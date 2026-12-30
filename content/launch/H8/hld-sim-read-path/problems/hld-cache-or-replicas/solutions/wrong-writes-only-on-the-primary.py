import json


def plan(need):
    load = need["reads"] + need["writes"]
    servers = -(-load * 100 // (70 * need["server_rps"]))
    best = None
    for gb, _ in need["hits"]:
        for replicas in range(51):
            design = {"servers": servers, "cache_gb": gb, "replicas": replicas}
            held = dict(report({**need, "writes": 0}, design))
            if held.get("database") and held["read_time"]:
                cost = simulate(need, design)["cost"]
                if best is None or cost < best[0]:
                    best = (cost, design)
                break
    if best is None or best[0] > need["budget"]:
        return None
    return best[1]


# ---- The simulator. The judge runs your design in the same one. ----
from fractions import Fraction


def bad_design(design, limits):
    """Why this is no design at all, or None: every name of `limits` with a whole number in its range, and no other name."""
    if not isinstance(design, dict) or set(design) != set(limits):
        return "a design has exactly these names: " + ", ".join(limits)
    for name, (low, high) in limits.items():
        if type(design[name]) is not int or not low <= design[name] <= high:
            return f"{name} is a whole number from {low} to {high}"
    return None


def simulate(need, design):
    """What the site does at its peak with this design. The numbers are exact fractions."""
    servers, gb, replicas = design["servers"], design["cache_gb"], design["replicas"]
    hit = max(percent for size, percent in need["hits"] if size <= gb)
    from_cache = Fraction(need["reads"] * hit, 100)
    from_db = need["reads"] - from_cache
    server_busy = Fraction(need["reads"] + need["writes"], servers * need["server_rps"])
    db_busy = (from_db / max(1, replicas) + need["writes"]) / need["db_rps"]
    read_ms = None  # the database cannot keep up
    if db_busy < 1:
        read_ms = 2 + from_db * need["db_ms"] / (1 - db_busy) / need["reads"]
    cost = servers * need["server_price"] + gb * need["gb_price"] + replicas * need["replica_price"]
    return {"server_busy": server_busy, "db_busy": db_busy, "read_ms": read_ms, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"servers": (1, 500), "cache_gb": (0, 512), "replicas": (0, 50)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("servers", m["server_busy"] <= Fraction(70, 100)),
        ("database", m["db_busy"] <= Fraction(80, 100)),
        ("read_time", m["read_ms"] is not None and m["read_ms"] <= need["limit_ms"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def main():
    for _ in range(int(input())):
        need = json.loads(input())
        design = plan(need)
        print(json.dumps(design))
        if design is None:
            print("no design")
        else:
            print(*[f"{name}:{'ok' if ok else 'fail'}" for name, ok in report(need, design)])


main()

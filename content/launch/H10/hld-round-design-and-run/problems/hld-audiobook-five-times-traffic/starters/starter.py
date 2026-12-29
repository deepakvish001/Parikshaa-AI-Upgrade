import json


def redesign(need):
    # TODO: a new shape for five times the listeners
    return dict(need["today"])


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
    """The library after the growth, in exact fractions."""
    chunk, gb = design["chunk_s"], design["edge_gb"]
    listeners = 5 * need["listeners"]
    hit = max(percent for size, percent in need["hits"] if size <= gb)
    requests = Fraction(listeners, chunk)
    mbps = Fraction(listeners * need["kbps"], 1000) * (1 + Fraction(chunk, 2 * need["sitting_s"]))
    wait = Fraction(hit * need["near_ms"] + (100 - hit) * need["far_ms"], 100)
    return {
        "server_busy": requests / (design["servers"] * need["server_rps"]),
        "shard_busy": requests / (design["shards"] * need["save_rps"]),
        "file_busy": mbps * (100 - hit) / 100 / (design["file_servers"] * need["file_mbps"]),
        "start_ms": wait + Fraction(1000 * chunk * need["kbps"], need["line_kbps"]),
        "cost": need["fixed"] + gb * need["gb_price"] + design["servers"] * need["server_price"]
        + design["shards"] * need["shard_price"] + design["file_servers"] * need["file_price"],
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"chunk_s": (2, 30), "edge_gb": (0, 1000), "servers": (1, 500), "shards": (1, 200), "file_servers": (1, 500)}
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("servers", m["server_busy"] <= Fraction(70, 100)),
        ("shards", m["shard_busy"] <= Fraction(70, 100)),
        ("files", m["file_busy"] <= Fraction(80, 100)),
        ("start", m["start_ms"] <= need["start_ms"]),
        ("cost", m["cost"] <= 2 * need["bill"]),
    ]


def main():
    for _ in range(int(input())):
        need = json.loads(input())
        design = redesign(need)
        print(json.dumps(design))
        if design is None:
            print("no design")
        else:
            print(*[f"{name}:{'ok' if ok else 'fail'}" for name, ok in report(need, design)])


main()

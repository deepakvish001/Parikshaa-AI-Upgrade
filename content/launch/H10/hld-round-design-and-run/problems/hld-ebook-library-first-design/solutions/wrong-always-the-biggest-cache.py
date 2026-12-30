import json


def plan(need):
    requests = need["searches"] + need["opens"]
    servers = 1 + -(-requests * 100 // (75 * need["server_rps"]))
    for_disk = -(-2 * need["books"] * need["book_mb"] // (need["disk_gb"] * 1000))
    best = None
    for gb, percent in need["hits"][-1:]:
        megabits = need["opens"] * (100 - percent) * need["book_mb"] * 8
        for_network = 1 + -(-megabits // (70 * need["link_mbps"]))
        files = max(for_disk, for_network)
        cost = servers * (need["server_price"] + gb * need["gb_price"]) + files * need["file_price"]
        if servers <= 100 and files <= 200 and cost <= need["budget"]:
            if best is None or cost < best[0]:
                best = (cost, {"servers": servers, "cache_gb": gb, "file_servers": files})
    return best[1] if best else None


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
    """The peak, with one app server and one file server down. A busy of None means that nobody is left."""
    servers, gb, files = design["servers"], design["cache_gb"], design["file_servers"]
    hit = max(percent for size, percent in need["hits"] if size <= gb)
    requests = need["searches"] + need["opens"]
    mbps = Fraction(need["opens"] * (100 - hit), 100) * need["book_mb"] * 8
    server_busy = Fraction(requests, (servers - 1) * need["server_rps"]) if servers > 1 else None
    link_busy = mbps / ((files - 1) * need["link_mbps"]) if files > 1 else None
    disk_busy = Fraction(2 * need["books"] * need["book_mb"], files * need["disk_gb"] * 1000)
    cost = servers * (need["server_price"] + gb * need["gb_price"]) + files * need["file_price"]
    return {"server_busy": server_busy, "disk_busy": disk_busy, "link_busy": link_busy, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"servers": (1, 100), "cache_gb": (0, 256), "file_servers": (1, 200)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("servers", m["server_busy"] is not None and m["server_busy"] <= Fraction(75, 100)),
        ("disk", m["disk_busy"] <= 1),
        ("network", m["link_busy"] is not None and m["link_busy"] <= Fraction(70, 100)),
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

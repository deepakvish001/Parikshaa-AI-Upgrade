import json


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


def first(need):
    money = need["budget"]
    for servers in range(1, min(100, money // need["server_price"]) + 1):
        for gb in range(257):
            left = money - servers * (need["server_price"] + gb * need["gb_price"])
            for files in range(1, min(200, max(0, left) // need["file_price"]) + 1):
                design = {"servers": servers, "cache_gb": gb, "file_servers": files}
                held = report(need, design)
                if not held[0][1]:
                    break
                if all(ok for _, ok in held):
                    return design
            else:
                if left >= 0:
                    continue
            break
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")

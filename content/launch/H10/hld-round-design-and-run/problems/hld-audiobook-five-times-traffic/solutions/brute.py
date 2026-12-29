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


def first(need):
    money = 2 * need["bill"] - need["fixed"]
    for chunk in range(2, 31):
        for gb in range(0, 1001):
            left = money - gb * need["gb_price"]
            if left < 0:
                break
            base = {"chunk_s": chunk, "edge_gb": gb, "servers": 1, "shards": 1, "file_servers": 1}
            if not dict(report(need, base))["start"]:
                continue
            for files in range(1, min(500, left // need["file_price"]) + 1):
                if not dict(report(need, {**base, "file_servers": files}))["files"]:
                    continue
                rest = left - files * need["file_price"]
                for servers in range(1, min(500, rest // need["server_price"]) + 1):
                    if not dict(report(need, {**base, "servers": servers}))["servers"]:
                        continue
                    for shards in range(1, min(200, (rest - servers * need["server_price"]) // need["shard_price"]) + 1):
                        design = {"chunk_s": chunk, "edge_gb": gb, "servers": servers, "shards": shards, "file_servers": files}
                        if all(ok for _, ok in report(need, design)):
                            return design
                break  # one more file server is only one more price: nothing else asks for it
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")

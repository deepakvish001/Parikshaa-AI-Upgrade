import json


def plan(need):
    miss = need["miss_units"]
    links = sum(hours * 3600 * writes for hours, _, writes in need["day"])
    stored = links * need["keep_days"] * need["link_bytes"]
    disk = -(-stored * 100 // (75 * need["shard_gb"] * 10**9))
    best = None
    for gb, hit in need["hits"]:
        # both in hundredths, so that they stay whole
        units = max(r * hit + (r * (100 - hit) + 100 * w) * miss for _, r, w in need["day"])
        requests = max(r * (100 - hit) + 100 * w for _, r, w in need["day"])
        servers = max(1, -(-units // (70 * need["server_units"])))
        shards = max(1, disk, -(-requests // (80 * need["shard_rps"])))
        if servers > 200 or shards > 64:
            continue
        design = {"servers": servers, "cache_gb": gb, "shards": shards}
        cost = servers * need["server_price"] + gb * need["gb_price"] + shards * need["shard_price"]
        part = cost - servers * need["server_price"]
        if best is None or part < best[0]:
            best = (part, design, cost)
    if best is None or best[2] > need["budget"]:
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
    """How busy each part is at its worst over the day, as exact fractions."""
    servers, gb, shards = design["servers"], design["cache_gb"], design["shards"]
    hit = max(percent for size, percent in need["hits"] if size <= gb)
    server_busy = shard_busy = Fraction(0)
    links = 0  # new links in one day
    for hours, reads, writes in need["day"]:
        hits = Fraction(reads * hit, 100)
        requests = reads - hits + writes
        units = hits + requests * need["miss_units"]
        server_busy = max(server_busy, units / (servers * need["server_units"]))
        shard_busy = max(shard_busy, requests / (shards * need["shard_rps"]))
        links += hours * 3600 * writes
    disk_full = Fraction(links * need["keep_days"] * need["link_bytes"], shards * need["shard_gb"] * 10**9)
    cost = servers * need["server_price"] + gb * need["gb_price"] + shards * need["shard_price"]
    return {"server_busy": server_busy, "shard_busy": shard_busy, "disk_full": disk_full, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"servers": (1, 200), "cache_gb": (0, 256), "shards": (1, 64)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("servers", m["server_busy"] <= Fraction(70, 100)),
        ("shards", m["shard_busy"] <= Fraction(80, 100)),
        ("disk", m["disk_full"] <= Fraction(75, 100)),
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

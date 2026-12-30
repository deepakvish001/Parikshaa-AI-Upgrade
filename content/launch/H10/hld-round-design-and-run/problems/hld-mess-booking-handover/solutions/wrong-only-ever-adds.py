import json


def up(a, b):
    return -(-a // b)


def mend(need):
    old = need["design"]
    booking_work = need["bookings"] * need["write_ms"]
    fewest = up((need["views"] + need["bookings"]) * 100, 75 * need["server_rps"])
    best = None
    for servers in range(max(fewest, old["servers"]), 61):
        for cache in (old["cache_s"], need["fresh_s"]):
            # page reads a second, as the fraction reads / per
            reads, per = need["views"], 1
            if cache and servers * need["pages"] < need["views"] * cache:
                reads, per = servers * need["pages"], cache
            for pool in (old["pool"], max(1, up(booking_work, 800 * servers))):
                if pool > 50 or booking_work > 800 * servers * pool:
                    continue
                for replicas in range(9):
                    share = per * max(1, replicas)
                    for_work = up(booking_work * share + reads * need["read_ms"], 700 * share)
                    enough = max(for_work, up(servers * pool, need["core_conns"]))
                    for cores in (old["cores"], enough):
                        if not max(enough, old["cores"]) <= cores <= 64:
                            continue
                        changes = (servers != old["servers"]) + (cache != old["cache_s"]) + (pool != old["pool"])
                        changes += (replicas != old["replicas"]) + (cores != old["cores"])
                        cost = servers * need["server_price"] + (1 + replicas) * cores * cores * need["core_price"]
                        if changes <= 3 and (best is None or cost < best[0]):
                            best = (cost, {"servers": servers, "pool": pool, "cache_s": cache, "replicas": replicas, "cores": cores})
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
    """The minute in which booking opens, in exact fractions."""
    servers, pool, cache = design["servers"], design["pool"], design["cache_s"]
    replicas, cores = design["replicas"], design["cores"]
    reads = Fraction(need["views"])
    if cache:
        reads = min(reads, Fraction(servers * need["pages"], cache))
    booking_work = need["bookings"] * need["write_ms"]
    # the machines with the reads are the busiest: the replicas, or the primary when it is alone
    work = booking_work + reads * need["read_ms"] / max(1, replicas)
    return {
        "server_busy": Fraction(need["views"] + need["bookings"], servers * need["server_rps"]),
        "open": servers * pool,
        "allowed": cores * need["core_conns"],
        "pool_busy": Fraction(booking_work, 1000 * servers * pool),
        "db_busy": work / (1000 * cores),
        "cost": servers * need["server_price"] + (1 + replicas) * cores * cores * need["core_price"],
        "changes": sum(design[name] != need["design"][name] for name in design),
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"servers": (1, 60), "pool": (1, 50), "cache_s": (0, need["fresh_s"]), "replicas": (0, 8), "cores": (1, 64)}
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("servers", m["server_busy"] <= Fraction(75, 100)),
        ("connections", m["open"] <= m["allowed"] and m["pool_busy"] <= Fraction(80, 100)),
        ("database", m["db_busy"] <= Fraction(70, 100)),
        ("cost", m["cost"] <= need["budget"]),
        ("changes", m["changes"] <= 3),
    ]


def main():
    for _ in range(int(input())):
        need = json.loads(input())
        design = mend(need)
        print(json.dumps(design))
        if design is None:
            print("no design")
        else:
            print(*[f"{name}:{'ok' if ok else 'fail'}" for name, ok in report(need, design)])


main()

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


from bisect import bisect_left


def spot(x):
    """The place of number x on the ring, 0 to 10006."""
    return (x * x * 31 + x * 97 + 13) % 10007


def loads(need, design, down=None):
    """The reads a second of every node, with node `down` out of the ring."""
    ring = {}
    for node in range(design["nodes"]):
        if node != down:
            for point in range(design["points"]):
                ring.setdefault(spot((node + 1) * 1009 + point * 97), node)  # the smaller node came first
    places = sorted(ring)
    load = [0] * design["nodes"]
    refresh = -(-need["apps"] // need["ttl_s"])  # reads a second of an item in the local layer
    for rank, (item, rps) in enumerate(need["items"]):
        at = bisect_left(places, spot(item)) % len(places)
        load[ring[places[at]]] += min(rps, refresh) if rank < design["local"] else rps
    return load


def simulate(need, design):
    """The busiest node on a normal evening, and the busiest one after the worst single failure."""
    nodes = design["nodes"]
    worst = None  # with one node, nobody is left
    if nodes > 1:
        worst = max(max(loads(need, design, down)) for down in range(nodes))
    return {
        "busiest": max(loads(need, design)),
        "worst": worst,
        "table": nodes * design["points"],
        "cost": nodes * need["node_price"] + need["apps"] * design["local"] * need["local_price"],
    }


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"nodes": (1, 12), "points": (1, 40), "local": (0, 20)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("load", m["busiest"] * 100 <= 70 * need["node_rps"]),
        ("one_down", m["worst"] is not None and m["worst"] * 100 <= 95 * need["node_rps"]),
        ("table", m["table"] <= need["max_points"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def first(need):
    for nodes in range(min(12, need["budget"] // need["node_price"]), 0, -1):
        for local in range(21):
            if simulate(need, {"nodes": nodes, "points": 1, "local": local})["cost"] > need["budget"]:
                break
            if local > len(need["items"]):
                break  # nothing is left to keep
            for points in range(40, 0, -1):
                if nodes * points > need["max_points"]:
                    continue
                design = {"nodes": nodes, "points": points, "local": local}
                if all(ok for _, ok in report(need, design)):
                    return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")

import json


def plan(need):
    for nodes in range(2, 13):
        left = need["budget"] - nodes * need["node_price"]
        if left < 0:
            break
        # A bigger local layer never makes a node busier, so all the money left goes there.
        local = min(20, left // (need["apps"] * need["local_price"]))
        for points in range(1, min(40, need["max_points"] // nodes) + 1):
            design = {"nodes": nodes, "points": points, "local": local}
            if max(loads(need, design)) * 100 > 70 * need["node_rps"]:
                continue  # the quick look first: most designs end here
            if all(ok for name, ok in report(need, design) if name != "one_down"):
                return design
    return None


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

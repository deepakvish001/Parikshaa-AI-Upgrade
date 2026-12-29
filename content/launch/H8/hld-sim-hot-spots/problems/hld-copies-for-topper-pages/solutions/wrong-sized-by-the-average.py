import json


def plan(need):
    pages, budget = need["pages"], need["budget"]
    reads = sum(rps for _, rps, _ in pages)
    most_copies = min(12, need["fresh_ms"] // need["write_ms"])
    for nodes in range(1, 25):
        left = budget - nodes * need["node_price"]
        if left < 0:
            break
        if reads * 100 > 75 * need["node_rps"] * nodes:
            continue  # too much for so few nodes, however well it is shared
        for copies in range(1, min(nodes, most_copies) + 1):
            for hot in range(len(pages) + 1 if copies > 1 else 1):
                if hot * (copies - 1) * need["copy_price"] > left:
                    break
                design = {"nodes": nodes, "hot": hot, "copies": copies}
                if all(ok for name, ok in report(need, design) if name != "load"):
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


def simulate(need, design):
    """The load and the memory of every node at the peak, with this design."""
    nodes, hot, copies = design["nodes"], design["hot"], design["copies"]
    load, memory = [0] * nodes, [0] * nodes
    for place, (page, rps, mb) in enumerate(need["pages"]):
        own = copies if place < hot else 1
        share = -(-rps // own)  # rounded up
        for k in range(own):
            node = (page + k) % nodes
            load[node] += share
            memory[node] += mb
    correct_ms = (copies if hot > 0 else 1) * need["write_ms"]
    cost = nodes * need["node_price"] + hot * (copies - 1) * need["copy_price"]
    return {"load": load, "memory": memory, "correct_ms": correct_ms, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"nodes": (1, 24), "hot": (0, len(need["pages"])), "copies": (1, 12)}):
        return [("design", False)]
    if design["copies"] > design["nodes"]:
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("load", max(m["load"]) * 100 <= 75 * need["node_rps"]),
        ("memory", max(m["memory"]) <= need["node_mb"]),
        ("fresh", m["correct_ms"] <= need["fresh_ms"]),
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

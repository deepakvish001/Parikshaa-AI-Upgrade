# Any design that holds every need is right: the simulator says so, not the reference's design.
# The program prints two lines for each case, the design as JSON (null when there is none) and what it says of the needs;
# only the design counts here, and it is run again.
import json
import sys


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


def fail(why):
    print(why)
    sys.exit(1)


needs = [json.loads(x) for x in open(sys.argv[1]).read().split("\n")[1:] if x.strip()]
wanted = [x for x in open(sys.argv[2]).read().split("\n") if x.strip()]
said = [x for x in open(sys.argv[3]).read().split("\n") if x.strip()]
if len(said) != 2 * len(needs):
    fail(f"two lines for each case: {2 * len(needs)}, not {len(said)}")
for i, need in enumerate(needs):
    try:
        design = json.loads(said[2 * i])
    except ValueError:
        fail(f"case {i + 1}: the design is not JSON")
    possible = json.loads(wanted[2 * i]) is not None
    if design is None:
        if possible:
            fail(f"case {i + 1}: a design exists")
        continue
    try:
        broken = [name for name, ok in report(need, design) if not ok]
    except Exception as e:
        fail(f"case {i + 1}: the simulator cannot run this design ({type(e).__name__})")
    if broken:
        fail(f"case {i + 1}: does not hold: {', '.join(broken)}")
    if not possible:
        fail(f"case {i + 1}: this design holds and the reference found none: tell us")

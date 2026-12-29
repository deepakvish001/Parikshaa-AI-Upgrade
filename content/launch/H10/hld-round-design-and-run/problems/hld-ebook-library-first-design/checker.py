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

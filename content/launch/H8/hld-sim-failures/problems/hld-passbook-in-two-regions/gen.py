import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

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
    """What each disaster of the list does to the passbook with this design, in minutes."""
    standby, sync = design["standby"], design["sync"]
    ship, gap = design["ship_min"], 60 * design["snap_h"]
    loss, back = [], []
    for d in need["disasters"]:
        if d["kind"] == "region":
            missing = max(0, need["servers"] - standby)
            down = d["minutes"] + missing * need["start_min"]
            if standby == 0:
                down += need["load_min"] + Fraction(gap, need["replay"])
            elif not sync:
                down += Fraction(ship, need["replay"])
            loss.append(0 if sync else ship + need["send_min"])
            back.append(down)
        elif d["kind"] == "garbled":
            loss.append(gap + d["minutes"])
            back.append(d["minutes"] + need["load_min"])
        else:  # the link between the regions is cut
            loss.append(0)
            back.append(d["minutes"] if sync else 0)
    entry_ms = need["own_ms"] + (need["trip_ms"] if sync else 0)
    cost = standby * need["server_price"] + Fraction(24, design["snap_h"]) * need["snap_price"]
    cost += need["sync_price"] if sync else Fraction(1440, ship) * need["ship_price"]
    return {"loss": loss, "back": back, "entry_ms": entry_ms, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"standby": (0, 12), "sync": (0, 1), "ship_min": (1, 60), "snap_h": (1, 48)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("loss", all(x <= d["loss_min"] for x, d in zip(m["loss"], need["disasters"]))),
        ("back", all(x <= d["back_min"] for x, d in zip(m["back"], need["disasters"]))),
        ("entry", m["entry_ms"] <= need["limit_ms"]),
        ("cost", m["cost"] <= need["budget"]),
    ]

TOP, MOST = 10**6, 10**6


def cheapest(need):
    best = None
    for sync in (0, 1):
        for standby in range(13):
            def holds(ship, snap):
                m = simulate(need, {"standby": standby, "sync": sync, "ship_min": ship, "snap_h": snap})
                fine = all(x <= d["loss_min"] and y <= d["back_min"] for x, y, d in zip(m["loss"], m["back"], need["disasters"]))
                return m["cost"] if fine and m["entry_ms"] <= need["limit_ms"] else None
            if holds(1, 1) is None:
                continue
            ship = 1
            while ship < 60 and holds(ship + 1, 1) is not None:
                ship += 1
            snap = 1
            while snap < 48 and holds(ship, snap + 1) is not None:
                snap += 1
            cost = holds(ship, snap)
            if best is None or cost < best:
                best = cost
    return None if best is None else -(-best.numerator // best.denominator) if isinstance(best, Fraction) else best


def draw(small, kind):
    servers = rng.randint(1, 4) if small else rng.randint(2, 12)
    start, load, replay = rng.randint(2, 15), rng.randint(10, 90), rng.choice([2, 4, 6, 10, 20, 40])
    disasters = []
    for _ in range(rng.randint(1, 2)):
        minutes = rng.randint(2, 20)
        spare = rng.choice([rng.randint(1, 5), rng.randint(3, servers * start + 5), rng.randint(servers * start + load, servers * start + load + 400)])
        loss = rng.choice([0, rng.randint(1, 5), rng.randint(3, 60), rng.randint(3, 60)]) if kind != "link" else rng.randint(1, 60)
        disasters.append({"kind": "region", "minutes": minutes, "loss_min": loss, "back_min": minutes + spare})
    if rng.random() < 0.8:
        minutes = rng.randint(5, 120)
        disasters.append({"kind": "garbled", "minutes": minutes, "loss_min": minutes + 60 * rng.randint(1, 48) + rng.randint(0, 59), "back_min": minutes + load + rng.randint(0, 60)})
    if rng.random() < (0.9 if kind == "link" else 0.4):
        minutes = rng.randint(5, 240)
        disasters.append({"kind": "link", "minutes": minutes, "loss_min": 0, "back_min": rng.choice([rng.randint(0, 60), minutes + rng.randint(0, 30)])})
    rng.shuffle(disasters)
    own = rng.randint(3, 12)
    return {
        "servers": servers,
        "start_min": start,
        "load_min": load,
        "replay": replay,
        "send_min": rng.randint(0, 3),
        "own_ms": own,
        "trip_ms": rng.randint(8, 40),
        "limit_ms": own + rng.choice([0, 10, 25, 40, 60]),
        "server_price": rng.randint(200, 900) if kind == "dear" else rng.randint(80, 500),
        "ship_price": rng.randint(1, 8),
        "snap_price": rng.randint(20, 400),
        "sync_price": rng.randint(300, 3000),
        "budget": 1,
        "disasters": disasters,
    }


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    need = draw(size == "small", kind)
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.93:
            continue
        need["budget"] = TOP
    else:
        none = low > 1 and rng.random() < 0.12
        need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 2, 5]) // 100
    if need["budget"] > MOST:
        continue
    print(json.dumps(need))
    made += 1

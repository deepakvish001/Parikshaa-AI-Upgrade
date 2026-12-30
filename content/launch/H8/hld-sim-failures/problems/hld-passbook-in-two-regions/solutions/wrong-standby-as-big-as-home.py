import json


def plan(need):
    regions = [d for d in need["disasters"] if d["kind"] == "region"]
    garbled = [d for d in need["disasters"] if d["kind"] == "garbled"]
    best = None
    for sync in (0, 1):
        for standby in range(need["servers"], need["servers"] + 1):
            ship, snap = 60, 48
            for d in garbled:
                snap = min(snap, (d["loss_min"] - d["minutes"]) // 60)
            for d in regions:
                rest = d["back_min"] - d["minutes"] - max(0, need["servers"] - standby) * need["start_min"]
                if not sync:
                    ship = min(ship, d["loss_min"] - need["send_min"])
                if standby == 0:
                    snap = min(snap, (rest - need["load_min"]) * need["replay"] // 60)
                elif not sync:
                    ship = min(ship, rest * need["replay"])
            if ship < 1 or snap < 1:
                continue
            design = {"standby": standby, "sync": sync, "ship_min": ship, "snap_h": snap}
            held = dict(report(need, design))
            if held["loss"] and held["back"] and held["entry"]:
                cost = simulate(need, design)["cost"]
                if best is None or cost < best[0]:
                    best = (cost, design)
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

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


def survives(need, standby, sync, ship, snap):
    x = need["replay"]
    for d in need["disasters"]:
        kind, minutes = d["kind"], d["minutes"]
        if kind == "link":
            if sync and minutes > d["back_min"]:
                return False
        elif kind == "garbled":
            if snap * 60 + minutes > d["loss_min"] or minutes + need["load_min"] > d["back_min"]:
                return False
        else:
            if not sync and ship + need["send_min"] > d["loss_min"]:
                return False
            down = minutes * x
            for number in range(1, need["servers"] + 1):
                if number > standby:
                    down += need["start_min"] * x
            if standby == 0:
                down += need["load_min"] * x + snap * 60
            elif not sync:
                down += ship
            if down > d["back_min"] * x:
                return False
    return True


def first(need):
    for sync in (0, 1):
        for standby in range(13):
            for ship in range(1, 61):
                for snap in range(1, 49):
                    if survives(need, standby, sync, ship, snap):
                        design = {"standby": standby, "sync": sync, "ship_min": ship, "snap_h": snap}
                        paid = standby * need["server_price"] * ship * snap + 24 * need["snap_price"] * ship
                        paid += need["sync_price"] * ship * snap if sync else 1440 * need["ship_price"] * snap
                        if paid <= need["budget"] * ship * snap and all(ok for _, ok in report(need, design)):
                            return design
                if sync:
                    break  # ship_min is not used
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")

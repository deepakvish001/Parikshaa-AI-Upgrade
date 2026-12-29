import json


def plan(need):
    data = need["cameras"] * need["gb_day"] * 365 * need["years"]
    best = None
    cheap = min(range(len(need["types"])), key=lambda i: need["types"][i][1] / need["types"][i][0])
    for kind, (tb, price, _) in [(cheap, need["types"][cheap])]:
        for copies in range(1, 5):
            disks = max(copies, -(-data * copies * 100 // (tb * 1000 * 80)))
            design = {"type": kind, "disks": disks, "copies": copies}
            if all(ok for _, ok in report(need, design)):
                if best is None or disks * price < best[0]:
                    best = (disks * price, design)
    return best[1] if best else None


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
    """What this store holds, how safe it is and what it costs. The numbers are exact fractions."""
    tb, price, fail_percent = need["types"][design["type"]]
    disks, copies = design["disks"], design["copies"]
    data = need["cameras"] * need["gb_day"] * 365 * need["years"]
    filled = Fraction(data * copies, disks * tb * 1000)
    p = Fraction(fail_percent, 100)
    hours = Fraction(tb * 1000, need["rebuild_gb"])
    loss = copies * p * (p * hours / 8760) ** (copies - 1)
    return {"filled": filled, "loss": loss, "cost": disks * price}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"type": (0, len(need["types"]) - 1), "disks": (1, 1000), "copies": (1, 4)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("space", m["filled"] <= Fraction(80, 100)),
        ("apart", design["disks"] >= design["copies"]),
        ("loss", m["loss"] <= Fraction(1, need["loss_one_in"])),
        ("rack", design["disks"] <= need["slots"]),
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

import sys


def number(text):
    try:
        return int(text)
    except ValueError:
        return None


def load_register(rows):
    accepted = []
    problems = []
    for k in range(len(rows)):
        if rows[k].replace(" ", "") == "":
            continue
        f = [x.strip() for x in rows[k].split(",")]
        if len(f) != 4:
            problems.append((k + 1, "wrong field count"))
            continue
        reasons = ["empty " + name for name, x in zip("stall owner items price".split(), f) if len(x) == 0]
        items = number(f[2])
        price = number(f[3])
        if items is None or items < 0:
            reasons.append("bad items")
        if price is None or price <= 0:
            reasons.append("bad price")
        if any(a[0] == f[0] for a in accepted):
            reasons.append("repeated stall")
        if reasons:
            problems.append((k + 1, reasons[0]))
        else:
            accepted.append((f[0], items * price))
    return sum(a[1] for a in accepted), problems


lines = sys.stdin.read().split("\n")
total, problems = load_register(lines[1:int(lines[0]) + 1])
for k, reason in problems:
    print(f"row {k}: {reason}")
print("total", total)

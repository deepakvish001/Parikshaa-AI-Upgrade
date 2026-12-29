import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


q = ints(1, 1, 2000)[0]
size = {"new": 0, "area": 0, "cost": 1, "square": 2, "rect": 3, "corner": 3}
asked = 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name] and all(x.isdigit() for x in rest), "a command and its numbers")
    a = [int(x) for x in rest]
    need(all(x >= 1 for x in a), "a number below 1")
    if name == "cost":
        need(a[0] <= 5000, "price")
    elif a:
        need(a[-1] <= 1000 and all(x <= 300 for x in a[:-1]), "a side or a count")
        need(name != "corner" or a[1] < a[0], "cut")
    asked += name in ("area", "cost")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")

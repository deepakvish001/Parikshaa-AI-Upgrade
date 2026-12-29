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
size = {"new": 0, "total": 0, "payable": 0, "round": 1, "item": 2, "flat": 2, "percent": 2}
asked = 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name] and all(x.isdigit() for x in rest), "a command and its numbers")
    a = [int(x) for x in rest]
    need(all(1 <= x <= 100000 for x in a), "a number out of range")
    need(name != "item" or (a[0] <= 10000 and a[1] <= 100), "price or quantity")
    need(name != "percent" or a[0] <= 100, "percent")
    need(name != "round" or 2 <= a[0] <= 100, "step")
    asked += name in ("total", "payable")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")

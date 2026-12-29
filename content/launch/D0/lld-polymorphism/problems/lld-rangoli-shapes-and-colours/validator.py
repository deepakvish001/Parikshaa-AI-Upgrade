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


q = ints(1, 1, 1000)[0]
size = {"circle": 3, "diamond": 3, "rect": 4, "cut": 2}
depth, asked = [], 0
for _ in range(q):
    name, *a = line().split(" ")
    if name in size:
        need(a and a[0] and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in a[0]), "a colour")
        a = a[1:]
        need(len(a) == size[name], "the numbers of a shape")
    else:
        need(name in ("colour", "layers") and len(a) == 2, "a command")
        asked += 1
    for x in a:
        need(x.lstrip("-").isdigit() and str(int(x)) == x and -1000 <= int(x) <= 1000, "a number out of range")
    a = [int(x) for x in a]
    if name in ("circle", "diamond"):
        need(a[2] >= 1, "radius")
    if name == "rect":
        need(a[0] <= a[2] and a[1] <= a[3], "corners")
    if name == "cut":
        need(all(1 <= i <= len(depth) for i in a), "a cut of shapes that exist")
        depth.append(1 + max(depth[i - 1] for i in a))
        need(depth[-1] <= 3, "too many cuts in one another")
    elif name in size:
        depth.append(0)
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")

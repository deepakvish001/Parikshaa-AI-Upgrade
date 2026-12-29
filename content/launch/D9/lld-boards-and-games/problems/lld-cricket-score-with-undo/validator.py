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
top = {"hit": 6, "noball": 6, "wide": 5, "byes": 5, "runout": 5}
plain = ("undo", "result", "score", "batting", "extras")


def good(name):
    return 1 <= len(name) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in name)


def number(x, lo, hi):
    return x.isdigit() and str(int(x)) == x and lo <= int(x) <= hi


asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    if name == "new":
        need(len(a) >= 3 and number(a[0], 1, 50) and number(a[1], 0, 1000) and number(a[2], 2, 11), "overs, target, n")
        need(len(a) == 3 + int(a[2]) and len(set(a[3:])) == int(a[2]) and all(map(good, a[3:])), "names")
    elif name in top:
        need(len(a) == 1 and number(a[0], 0, top[name]), "runs")
    elif name in ("late", "runs"):
        need(len(a) == 1 and good(a[0]), "a name")
    else:
        need(name in plain + ("other", "out", "penalty") and not a, "a command")
    asked += name in plain or name == "runs"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")

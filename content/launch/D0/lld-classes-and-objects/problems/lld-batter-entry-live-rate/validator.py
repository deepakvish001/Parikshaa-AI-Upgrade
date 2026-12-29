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


import re
q = ints(1, 1, 2000)[0]
size = {"batter": 1, "ball": 2, "fix": 3, "card": 1, "faster": 2}
known, asked = set(), 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(re.fullmatch("[a-z0-9_-]+", a[0]), "a name")
    if name == "batter":
        need(a[0] not in known, "a name used twice")
        known.add(a[0])
    need(a[0] in known, "a batter that was not made")
    if name == "faster":
        need(a[1] in known, "a batter that was not made")
    if name in ("ball", "fix"):
        need(all(x.isdigit() for x in a[1:]) and int(a[-1]) <= 6, "runs")
        need(name == "ball" or int(a[1]) <= 2000, "the number of a ball")
    asked += name not in ("batter", "ball")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")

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
lifts = []
now = 0
shown = 0
size = {"new": 2, "use": 1, "press": 1, "call": 2, "board": 1, "robot": 2, "step": 0, "go": 1, "where": 0, "waiting": 0}
for i in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(i > 0 or name == "new", "the first command is new")
    if name == "board":
        need(re.fullmatch(r"[a-z0-9_-]+", a[0]), "a name")
    elif name == "call":
        need(a[0].isdigit() and int(a[0]) <= 99 and a[1] in ("up", "down"), "a floor and a direction")
    else:
        need(all(x.isdigit() and int(x) <= 99 for x in a), "numbers")
    if name == "new":
        need(1 <= int(a[0]) <= 60 and int(a[1]) <= int(a[0]), "top and start")
        lifts.append(0)
        now = len(lifts) - 1
    elif name == "use":
        need(1 <= int(a[0]) <= len(lifts), "no such lift")
        now = int(a[0]) - 1
    elif name in ("board", "robot"):
        lifts[now] += 1
        need(lifts[now] <= 4, "too many panels")
    elif name == "go":
        need(1 <= int(a[0]) <= 60, "k")
    shown += name not in ("new", "use", "board", "robot")
need(shown > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")

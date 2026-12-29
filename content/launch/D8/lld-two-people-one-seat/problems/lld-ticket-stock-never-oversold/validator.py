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
size = {"add": 2, "sell": 2, "left": 1, "taken": 0, "crowd": 4}
crowds = said = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(not a or re.fullmatch(r"[a-z0-9_-]+", a[0]), "a name")
    need(all(x.isdigit() and int(x) >= 1 for x in a[1:]), "a number")
    b = [int(x) for x in a[1:]]
    need(not b or b[-1] <= 1000, "count")
    if name == "crowd":
        crowds += 1
        need(2 <= b[0] <= 6 and b[1] <= 50, "people and tries")
    said += name != "add"
need(crowds <= 10, "at most 10 crowds")
need(said > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")

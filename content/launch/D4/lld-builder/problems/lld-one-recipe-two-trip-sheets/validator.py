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


q = ints(1, 1, 500)[0]
size = {"home": 1, "stop": 3, "clear": 0, "text": 1, "calls": 1, "twice": 1, "cost": 4, "both": 4}
n = asked = 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its words")
    if name in ("home", "stop"):
        city = rest.pop(0)
        need(1 <= len(city) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in city), "a city")
    need(all(x.isdigit() for x in rest), "whole numbers")
    a = [int(x) for x in rest]
    need(not a or 1 <= a[0] <= 2000, "km")
    if name == "stop":
        need(a[1] <= 10, "nights")
        n += 1
        need(n <= 20, "too many stops")
    elif name == "clear":
        n = 0
    elif name != "home":
        asked += 1
        need(len(a) == 1 or (a[1] <= 50 and a[2] <= 5000 and a[3] <= 1000), "prices")
need(asked > 0, "no plan is asked for")

need(AT == len(DATA), "extra lines at the end")

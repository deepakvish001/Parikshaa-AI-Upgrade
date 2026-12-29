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
size = {"near": 0, "fair": 1, "use": 1, "cab": 3, "request": 4, "arrive": 1, "start": 1, "finish": 3, "cancel": 2, "giveup": 2, "show": 1, "owes": 1}
services, last, asked = 1, 0, 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its words")
    if name in ("cab", "request", "owes"):
        need(rest[0] != "" and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in rest[0]) and not rest[0].isdigit(), "a name")
        rest = rest[1:]
    need(all(x.isdigit() and str(int(x)) == x for x in rest), "whole numbers")
    a = [int(x) for x in rest]
    if name in ("near", "fair"):
        services += 1
        need(name == "near" or 1 <= a[0] <= 100, "k")
    elif name == "use":
        need(1 <= a[0] <= services, "a service that is open")
    else:
        asked += 1
    if name in ("arrive", "start", "finish", "cancel", "giveup", "show"):
        need(1 <= a[0] <= 1000, "trip")
    if name in ("cab", "request"):
        need(all(v <= 1000 for v in a[:2]), "a place")
    if name == "finish":
        need(all(v <= 1000 for v in a[1:]), "a place")
    if name in ("request", "cancel", "giveup"):
        need(last <= a[-1] <= 1000000, "the time goes back or is too large")
        last = a[-1]
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")

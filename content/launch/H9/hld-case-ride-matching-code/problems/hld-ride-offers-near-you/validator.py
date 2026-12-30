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


q = ints(1, 2, 20001)[0]
s = ints(3, 1, 10000)
need(s[0] <= 5000 and s[1] <= 100, "reach or wait out of range")
last, rides = 0, 0
places, pickups = {}, []
sizes = {"at": 5, "ask": 5, "yes": 4, "no": 4, "done": 3}
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in sizes and len(w) == sizes[w[0]], "a known word with the right count of numbers")
    need(all(v.isdigit() for v in w[1:]), "whole numbers")
    v = [int(a) for a in w[1:]]
    need(last <= v[0] <= 10000, "the time goes back or is too large")
    last = v[0]
    if w[0] == "ask":
        need(v[1] == rides + 1, "rides are numbered in order")
        rides += 1
        need(rides <= 5000, "too many rides")
    else:
        need(1 <= v[1] <= 5000, "driver out of range")
    if w[0] in ("at", "ask"):
        need(v[2] <= 10**6 and v[3] <= 10**6, "place out of range")
        if w[0] == "at":
            places.setdefault((v[2] // s[0], v[3] // s[0]), []).append((v[2], v[3]))
        else:
            pickups.append((v[2], v[3]))
    if w[0] in ("yes", "no"):
        need(1 <= v[2] <= rides, "an answer about a ride that was never asked")
near = 0
for x, y in pickups:
    for c in range(x // s[0] - 1, x // s[0] + 2):
        for d in range(y // s[0] - 1, y // s[0] + 2):
            near += sum((a - x) ** 2 + (b - y) ** 2 <= s[0] ** 2 for a, b in places.get((c, d), ()))
    need(near <= 100000, "too many places near the pickups")

need(AT == len(DATA), "extra lines at the end")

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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    c, m = ints(2, 1, 20000)
    need(c <= 400, "c is at most 400")
    total += m
    curve = ints(c, 0, 100000)
    need(sum(curve) >= 1, "the curve has at least one fraud")
    rides = ints(m, 0, 1000000)
    age = ints(m, 0, 1000)
    seen = ints(m, 0, 1000000)
    first = min(d for d in range(c) if curve[d])
    need(all(s <= r and (s == 0 or a >= first) for r, a, s in zip(rides, age, seen)), "seen fits rides and age")
need(total <= 40000, "the sum of m is at most 40000")

need(AT == len(DATA), "extra lines at the end")

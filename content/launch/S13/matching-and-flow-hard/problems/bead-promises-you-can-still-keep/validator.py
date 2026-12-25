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


m, n, q = ints(3, 1, 30000)
ints(m, 0, 10**9)
pl = pr = 1
for i in range(n):
    l, r = ints(2, 1, m)
    need(l <= r, "L must not pass R")
    need(l >= pl and r >= pr, "the windows must move to the right")
    pl, pr = l, r
alive = set()
for e in range(1, q + 1):
    parts = [int(x) for x in line().split()]
    need(parts and parts[0] in (1, 2), "the kind must be 1 or 2")
    if parts[0] == 1:
        need(len(parts) == 3 and 1 <= parts[1] <= n and 1 <= parts[2] <= 10**9, "a bad event of kind 1")
        alive.add(e)
    else:
        need(len(parts) == 2 and parts[1] in alive, "event k must be a live promise")
        alive.discard(parts[1])

need(AT == len(DATA), "extra lines at the end")

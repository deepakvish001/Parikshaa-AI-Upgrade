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


c = ints(1, 1, 60)[0]
total = asked = 0
for _ in range(c):
    n, q, budget, head, shrink = ints(5, 0, 100000000)
    need(2 <= n <= 20000 and 1 <= q <= 20000 and budget >= 1, "n, q or budget out of range")
    need(head <= 1000 and 1 <= shrink <= 1000, "head or shrink out of range")
    total += n
    asked += q
    ints(n, 1, 5000)
    link = ints(n, -1, 20000)
    need(all(x == -1 or 1 <= x < i for i, x in enumerate(link)), "a link points to an earlier message, not to the system note")
    last = [0] * (n + 1)
    for i, x in enumerate(link):
        if x >= 0:
            last[x] = i
    far, open_ = 0, [False] * (n + 1)
    for p in range(1, n + 1):
        open_[p] = far >= p
        far = max(far, last[p])
    for m in ints(q, 2, n):
        need(not open_[m], "a call is still waiting for its result at a moment")
need(total <= 20000 and asked <= 20000, "the sums of n and q are at most 20000")

need(AT == len(DATA), "extra lines at the end")

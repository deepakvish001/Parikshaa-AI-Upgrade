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
    row = line().split()
    need(len(row) == 3, "B, A and eps")
    B, W, eps = int(row[0]), int(row[1]), float(row[2])
    need(B >= 1 and 1 <= W <= 400 and 0 <= eps <= 1, "B, A or eps out of range")
    total += B * W
    tau = [float(x) for x in line().split()]
    need(len(tau) == B and all(x == 0 or 0.0001 <= x <= 5 for x in tau), "B temperatures")
    for _ in range(2 * B):
        r = line().split()
        need(len(r) == W and all(0 <= float(x) <= 1 for x in r), "A numbers from 0 to 1")
    legal = [ints(W, 0, 1) for _ in range(B)]
    need(all(any(r) for r in legal), "every board has a legal move")
    for b in range(B):
        v = ints(W, 0, 1000000)
        need(all(o or not x for o, x in zip(legal[b], v)), "no looks at illegal moves")
need(total <= 30000, "the sum of B * A is at most 30000")

need(AT == len(DATA), "extra lines at the end")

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
    head = line().split()
    need(len(head) == 6, "six numbers")
    m, d, patience, cap = map(int, head[:4])
    tol_slope, tol_gain = map(float, head[4:])
    need(m >= 1 and 1 <= d <= 20 and 1 <= patience <= 1000 and 0 <= cap <= m - 1, "m, d, patience and cap in their ranges")
    need(0.000001 <= tol_slope <= 1000 and 0.000001 <= tol_gain <= 1000, "tolerances in their range")
    total += m * d
    loss = [float(v) for v in line().split()]
    need(len(loss) == m and all(0 <= v <= 1000 for v in loss), "m losses from 0 to 1000")
    need(all(abs(a - b - tol_gain) > 0.00000001 for a, b in zip(loss, loss[1:])), "a fall too near to tol_gain")
    for _ in range(m):
        row = [float(v) for v in line().split()]
        need(len(row) == d and all(-1000 <= v <= 1000 for v in row), "d slopes from -1000 to 1000")
        need(abs(sum(v * v for v in row) ** 0.5 - tol_slope) > 0.00000001, "a length too near to tol_slope")
need(total <= 40000, "the sum of m times d is at most 40000")

need(AT == len(DATA), "extra lines at the end")

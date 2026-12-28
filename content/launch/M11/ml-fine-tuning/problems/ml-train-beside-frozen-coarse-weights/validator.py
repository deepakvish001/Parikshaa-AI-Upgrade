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


def table(a, b, top):
    for _ in range(a):
        row = line().split()
        need(len(row) == b and all(-top <= float(x) <= top for x in row), "a row of %d numbers up to %d" % (b, top))


for _ in range(t):
    head = line().split()
    need(len(head) == 7, "a case starts with m, n, r, k, block, alpha and lr")
    m, n, r, k, block, alpha = (int(x) for x in head[:6])
    need(1 <= m <= 120 and 1 <= n <= 120 and 1 <= r <= 8 and 1 <= k <= 200, "m, n, r and k in their ranges")
    need(1 <= block <= m * n and 1 <= alpha <= 32 and 0 <= float(head[6]) <= 0.5, "block, alpha and lr in their ranges")
    total += (m + k) * (n + m)
    level = [float(x) for x in line().split()]
    need(len(level) == 16 and level[0] == -1 and level[-1] == 1, "16 levels from -1 to 1")
    need(all(a < b for a, b in zip(level, level[1:])), "the levels rise")
    table(m, n, 10)
    table(r, n, 10)
    table(m, r, 10)
    table(k, n, 10)
    table(k, m, 100)
need(total <= 80000, "the sum of (m + k) times (n + m) is at most 80000")

need(AT == len(DATA), "extra lines at the end")

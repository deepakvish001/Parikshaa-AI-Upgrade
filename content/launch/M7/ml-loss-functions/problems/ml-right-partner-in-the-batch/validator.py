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
    need(len(head) == 4, "n, m, dim and heat")
    n, m, dim, heat = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(1 <= n <= 1200 and 1 <= m <= 1200 and 1 <= dim <= 32 and 0.001 <= heat <= 5, "a number is out of range")
    total += n + m
    ints(n, 0, 10 ** 9)
    ints(m, 0, 10 ** 9)
    for _ in range(n + m):
        row = [float(x) for x in line().split()]
        need(len(row) == dim and all(-10 <= x <= 10 for x in row), "dim coordinates")
        need(sum(x * x for x in row) >= 0.25, "a row has at least the length 0.5")
need(total <= 2400, "the sum of n + m is at most 2400")

need(AT == len(DATA), "extra lines at the end")

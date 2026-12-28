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


t = ints(1, 1, 30)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 6, "six numbers in a case's first line")
    N, m, n, T = (int(x) for x in head[:4])
    need(1 <= N <= 40 and 1 <= m <= 3000 and 1 <= n <= 5 and 1 <= T <= 12, "sizes in range")
    need(0.01 <= float(head[4]) <= 2 and 0.001 <= float(head[5]) <= 10, "eta and eps in range")
    total += N * m
    for width in [m] * N + [n] * N:
        row = line().split()
        need(len(row) == width and all(-20 <= float(x) <= 20 for x in row), "a row of numbers from -20 to 20")
need(total <= 60000, "the sum of N * m is at most 60000")

need(AT == len(DATA), "extra lines at the end")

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


def nums(count, lo, hi):
    row = line().split()
    need(len(row) == count and all(lo <= float(v) <= hi for v in row), "a row has a wrong length or a number out of range")
    return [float(v) for v in row]


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 8, "a case starts with 8 numbers")
    S, a, d, m, start = (int(v) for v in head[:5])
    alpha, beta, gamma = (float(v) for v in head[5:])
    need(1 <= S <= 30 and 2 <= a <= 6 and 1 <= d <= 8 and m >= 1 and 0 <= start < S, "a size is out of range")
    need(0 < alpha <= 0.5 and 0 < beta <= 0.5 and 0 <= gamma <= 1, "a rate is out of range")
    total += m
    for _ in range(S):
        nums(d, -2, 2)
    for _ in range(S):
        ints(a, -1, S - 1)
    for _ in range(S):
        nums(a, -10, 10)
    for _ in range(d):
        nums(a, -1000, 1000)
    nums(d, -10, 10)
    need(all(0 < v < 1 for v in nums(m, 0, 1)), "u lies between 0 and 1")
need(total <= 20000, "the sum of m is at most 20000")

need(AT == len(DATA), "extra lines at the end")

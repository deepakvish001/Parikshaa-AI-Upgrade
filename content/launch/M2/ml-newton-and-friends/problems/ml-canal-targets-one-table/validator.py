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
    need(len(head) == 6, "six numbers in the first line of a case")
    n, d, k, rounds = int(head[0]), int(head[1]), int(head[2]), int(head[5])
    need(1 <= n <= 2000 and 1 <= d <= 20000 and 1 <= k <= 8 and 1 <= rounds <= 40, "sizes in range")
    need(0.5 <= float(head[3]) <= 1000 and 1e-9 <= float(head[4]) <= 0.5, "lam and tol in range")
    total += (n + k) * d
    need(total <= 300000, "the sum of (n + k) * d is at most 300000")
    for _ in range(n):
        ints(d, -9, 9)
    for _ in range(k):
        ints(d, -99, 99)

need(AT == len(DATA), "extra lines at the end")

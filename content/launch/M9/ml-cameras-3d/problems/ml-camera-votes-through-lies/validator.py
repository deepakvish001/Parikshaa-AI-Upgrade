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
    need(len(head) == 6, "n, s, k, limit, flat and miss")
    n, s, k = int(head[0]), int(head[1]), int(head[2])
    limit, flat, miss = float(head[3]), float(head[4]), float(head[5])
    need(4 <= n <= 5000 and 1 <= s <= 20000 and 1 <= k <= 20, "n, s and k in range")
    need(0.1 <= limit <= 20 and 1 <= flat <= 100000 and 0.000001 <= miss <= 0.5, "limit, flat and miss in range")
    total += n * s
    for _ in range(n):
        row = line().split()
        need(len(row) == 4 and all(abs(float(x)) <= 10000 for x in row), "a match has four numbers in range")
    for _ in range(s):
        need(len(set(ints(4, 0, n - 1))) == 4, "four different matches")
    for _ in range(k):
        row = line().split()
        need(len(row) == 2 and all(abs(float(x)) <= 10000 for x in row), "a spot has two numbers in range")
need(total <= 20000000, "the sum of n times s is at most 20000000")

need(AT == len(DATA), "extra lines at the end")

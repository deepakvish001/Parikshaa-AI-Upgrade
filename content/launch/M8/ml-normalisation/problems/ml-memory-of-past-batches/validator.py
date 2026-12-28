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


def floats(count, lo, hi):
    row = line().split()
    need(len(row) == count and all(lo <= float(v) <= hi for v in row), "%d numbers from %s to %s" % (count, lo, hi))


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 5, "k D Q m eps")
    k, D, Q = int(head[0]), int(head[1]), int(head[2])
    need(1 <= k <= 1000 and 1 <= D <= 100 and 1 <= Q <= 100, "k, D and Q are in range")
    need(0 < float(head[3]) <= 1 and 0.00001 <= float(head[4]) <= 1, "m and eps are in range")
    total += Q * D
    for _ in range(k):
        n = ints(1, 2, 1000)[0]
        total += n * D
        for _ in range(n):
            floats(D, -100, 100)
    for _ in range(Q):
        floats(D, -100, 100)
need(total <= 40000, "at most 40000 numbers in all")

need(AT == len(DATA), "extra lines at the end")

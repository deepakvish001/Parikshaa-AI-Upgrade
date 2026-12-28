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
    need(len(head) == 3, "n, m and gamma")
    n, m, g = int(head[0]), int(head[1]), float(head[2])
    need(1 <= n <= 80 and m >= 1 and 0.9 <= g <= 1, "n, m or gamma is out of range")
    total += m
    for _ in range(m):
        u, v, f = line().split()
        need(0 <= int(u) < n and 0 <= int(v) < n and abs(float(f)) <= 1000, "a move is out of range")
need(total <= 40000, "the sum of m is at most 40000")

need(AT == len(DATA), "extra lines at the end")

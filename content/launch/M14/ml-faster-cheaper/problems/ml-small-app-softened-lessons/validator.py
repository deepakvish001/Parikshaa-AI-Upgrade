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
    need(len(head) == 4, "four numbers in the first line of a case")
    n, c, T, a = int(head[0]), int(head[1]), float(head[2]), float(head[3])
    need(1 <= n <= 20000 and 2 <= c <= 200 and 0.5 <= T <= 20 and 0 <= a <= 1, "the first line is in range")
    total += n * c
    for _ in range(2 * n):
        row = [float(v) for v in line().split()]
        need(len(row) == c and all(-2000 <= v <= 2000 for v in row), "c scores from -2000 to 2000")
    ints(n, -1, c - 1)
need(total <= 40000, "the sum of n times c is at most 40000")

need(AT == len(DATA), "extra lines at the end")

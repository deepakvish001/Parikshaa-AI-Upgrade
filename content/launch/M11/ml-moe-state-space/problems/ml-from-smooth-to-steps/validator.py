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
    need(len(head) == 4 and head[3] in ("hold", "middle"), "n m step rule")
    n, m, step = int(head[0]), int(head[1]), float(head[2])
    need(1 <= n <= 10000 and 1 <= m <= 6 and 0 < step <= 10, "sizes")
    total += n
    a = [float(x) for x in line().split()]
    need(len(a) == n and all(-1e6 <= x <= 100 and x * step <= 1 for x in a), "n rates with a * step at most 1")
    for _ in range(n):
        row = line().split()
        need(len(row) == m and all(-1000 <= float(x) <= 1000 for x in row), "m numbers from -1000 to 1000")
need(total <= 10000, "the sum of n is at most 10000")

need(AT == len(DATA), "extra lines at the end")

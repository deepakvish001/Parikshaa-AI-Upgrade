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
    need(len(head) == 3 and head[0] in ("relu", "sigmoid"), "name n m")
    n, m = int(head[1]), int(head[2])
    need(1 <= n <= 1000 and 1 <= m <= 1000, "n or m out of range")
    total += n * m
    for i in range(2 * n):
        row = [float(v) for v in line().split()]
        need(len(row) == m, "m numbers a row")
        need(all(abs(v) <= (1000 if i < n else 1000000) for v in row), "a number is out of range")
need(total <= 30000, "the sum of n * m is at most 30000")

need(AT == len(DATA), "extra lines at the end")

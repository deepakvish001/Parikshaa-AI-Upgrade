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
    need(len(head) == 4, "a case starts with n m D f")
    n, m, D = (int(x) for x in head[:3])
    need(1 <= n <= 2000 and 1 <= m <= 200 and 1 <= D <= 200, "n, m or D is out of range")
    need(0.0001 <= float(head[3]) <= 1, "f is from 0.0001 to 1")
    total += n * m * D
    for _ in range(n + m):
        row = line().split()
        need(len(row) == D and all(0 <= float(x) <= 1 for x in row), "D readings from 0 to 1")
need(total <= 12000000, "the sum of n * m * D is at most 12000000")

need(AT == len(DATA), "extra lines at the end")

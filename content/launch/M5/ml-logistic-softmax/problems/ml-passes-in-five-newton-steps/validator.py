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
    head = line().split(" ")
    need(len(head) == 4 and all(v.isdigit() for v in head[:3]), "n, d, steps and lam")
    n, d, steps = map(int, head[:3])
    need(1 <= n <= 20000 and 1 <= d <= 80 and 1 <= steps <= 12 and 0.01 <= float(head[3]) <= 100, "sizes and lam inside their limits")
    total += n * d
    row = line().split(" ")
    need(len(row) == d + 1 and all(-100 <= float(v) <= 100 for v in row), "d + 1 numbers of the start")
    for _ in range(n):
        row = line().split(" ")
        need(len(row) == d + 1 and all(-10 <= float(v) <= 10 for v in row[:d]) and row[d] in ("0", "1"), "d clues and y")
need(total <= 130000, "the sum of n * d is at most 130000")

need(AT == len(DATA), "extra lines at the end")

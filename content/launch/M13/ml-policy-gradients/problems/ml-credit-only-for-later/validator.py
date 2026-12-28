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


c = ints(1, 1, 60)[0]
total = 0
for _ in range(c):
    head = line().split()
    need(len(head) == 3, "b, T and gamma")
    b, T, gamma = int(head[0]), int(head[1]), float(head[2])
    need(1 <= b <= 2000 and 1 <= T <= 1000 and 0 <= gamma <= 1, "b, T or gamma out of range")
    total += b * T
    ints(b, 1, T)
    for i in range(2 * b):
        row = [float(x) for x in line().split()]
        lo, hi = (-100, 100) if i < b else (-20, 0)
        need(len(row) == T and all(lo <= x <= hi for x in row), "T numbers in range")
need(total <= 40000, "the sum of b times T is at most 40000")

need(AT == len(DATA), "extra lines at the end")

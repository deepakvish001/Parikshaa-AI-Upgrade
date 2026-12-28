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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    n, q = ints(2, 1, 60000)
    need(q <= 20, "at most 20 targets")
    total += n * q
    need(total <= 60000, "the sum of n * q is at most 60000")
    row = line().split()
    need(len(row) == q and all(0.01 <= float(x) <= 0.99 and len(x) == 4 for x in row), "q targets from 0.01 to 0.99")
    need(len(set(row)) == q, "the targets are all different")
    for _ in range(n):
        ints(q + 1, 0, 100000)

need(AT == len(DATA), "extra lines at the end")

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
    n, k = ints(2, 1, 40000)
    total += n * k
    row = line().split()
    need(len(row) == n and all(-1000000 <= float(x) <= 1000000 for x in row), "n scores")
    row = line().split()
    need(len(row) == k and all(float(x) == 0 or 0.01 <= float(x) <= 100 for x in row), "k temperatures, 0 or from 0.01 to 100")
need(total <= 40000, "the sum of n times k is at most 40000")

need(AT == len(DATA), "extra lines at the end")

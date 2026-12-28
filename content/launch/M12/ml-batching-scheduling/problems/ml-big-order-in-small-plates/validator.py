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
total = reads = writes = 0
for _ in range(t):
    n, budget, a, c = ints(4, 0, 100000)
    need(1 <= n <= 20000 and budget >= 1 and a <= 1000 and 1 <= c <= 100, "n, budget, a or c out of range")
    total += n
    before = 0
    for _ in range(n):
        x, p, g = ints(3, 0, 1000000000)
        need(x >= before, "arrivals never fall")
        need(p >= 1 and g >= 1, "prompt and need are at least 1")
        reads += p
        writes += g
        before = x
need(total <= 20000, "the sum of n is at most 20000")
need(reads <= 300000 and writes <= 300000, "the sums of prompt and need are at most 300000")

need(AT == len(DATA), "extra lines at the end")

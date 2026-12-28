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
cells_, pairs = 0, 0
for _ in range(t):
    n, k = ints(2, 1, 1000)
    need(n <= 250, "n is at most 250")
    cells_ += n * k
    pairs += n * n
    for _ in range(n):
        need(sum(ints(k, 0, 1000000)) > 0, "every row has at least one order")
need(cells_ <= 60000, "the sum of n * k is at most 60000")
need(pairs <= 62500, "the sum of n * n is at most 62500")

need(AT == len(DATA), "extra lines at the end")

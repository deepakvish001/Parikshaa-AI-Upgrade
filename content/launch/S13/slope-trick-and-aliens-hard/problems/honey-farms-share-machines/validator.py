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


n, k = ints(2, 1)
need(2 <= n <= 4 * 10**4, "n is out of range")
need(k <= n // 2, "k must be at most n / 2")
ints(n, 0, 10**5)
for i in range(2, n + 1):
    p, t = ints(2, 0)
    need(1 <= p < i, f"the parent of farm {i} must be from 1 to {i - 1}")
    need(t <= 1000, "a toll is too large")

need(AT == len(DATA), "extra lines at the end")

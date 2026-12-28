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
    n, a, b, g = ints(4, 0, 300)
    need(n >= 1 and 1 <= a <= 4 and 1 <= b <= 4 and g <= 4, "sizes in range")
    total += n * n * a * b
    need(total <= 100000, "the sum of n*n*a*b is at most 100000")
    for _ in range(g):
        need(sorted(ints(n, 0, n - 1)) == list(range(n)), "a move is a rearrangement")
    for _ in range(n * a + 1):
        ints(n * b, -99, 99)

need(AT == len(DATA), "extra lines at the end")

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
long = 0
for _ in range(t):
    n, copies, pivot = ints(3, 0, 1000000)
    need(1 <= n <= 20000 and copies >= 1 and n * copies <= 1000000, "n and copies")
    need(pivot <= 99, "pivot is at most 99")
    total += n
    long += n * copies
    for _ in range(n):
        d, m, y = ints(3, -10, 9999)
        need(d <= 100 and m <= 100, "day and month are at most 100")
need(total <= 20000, "the sum of n is at most 20000")
need(long <= 10000000, "the sum of n * copies is at most 10000000")

need(AT == len(DATA), "extra lines at the end")

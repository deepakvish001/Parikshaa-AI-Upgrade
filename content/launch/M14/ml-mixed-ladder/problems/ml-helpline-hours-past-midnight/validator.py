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
    n, day, later, earlier = ints(4, 1, 100000)
    need(n <= 50000 and n <= day and later <= 1000 and earlier <= 1000, "n, day and prices in range")
    total += n
    times = ints(n, 0, day - 1)
    need(len(set(times)) == n, "times are different")
    need(sum(ints(n, 0, 1000)) == sum(ints(n, 0, 1000)), "equal sums")
need(total <= 50000, "the sum of n is at most 50000")

need(AT == len(DATA), "extra lines at the end")

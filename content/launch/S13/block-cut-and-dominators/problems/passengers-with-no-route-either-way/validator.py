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


n = ints(1, 1, 45000)[0]
follow = [0] * (n + 3)  # the next station on the right edge, 0 for those off it
follow[1] = 2
for i in range(3, n + 3):
    a, b, w = [int(x) for x in line().split()]
    need(1 <= a < i and 1 <= b < i and 1 <= w <= 10**6, "a number is out of range")
    need(a != 2 and follow[a], "a is not on the right edge")
    x = follow[a]
    while x != b:
        need(x != 2, "b does not come after a on the right edge")
        gone, x = x, follow[x]
        follow[gone] = 0
    follow[a], follow[i] = i, b

need(AT == len(DATA), "extra lines at the end")

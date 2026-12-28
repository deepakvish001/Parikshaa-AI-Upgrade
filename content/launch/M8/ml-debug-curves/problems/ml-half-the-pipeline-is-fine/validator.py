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
stages = 0
for _ in range(t):
    n, f = ints(2, 1, 1000000)
    need(f <= n, "f is at most n")
    row = [int(x) for x in line().split()]
    s, closed = row[0], row[1:]
    need(0 <= s <= n - 1 and len(closed) == s, "s and then s stages")
    need(all(1 <= x <= n - 1 for x in closed), "a stage from 1 to n - 1")
    need(all(x < y for x, y in zip(closed, closed[1:])), "stages in rising order")
    total += n
    stages += s
need(total <= 1000000, "the sum of n is at most 1000000")
need(stages <= 2000, "the sum of s is at most 2000")

need(AT == len(DATA), "extra lines at the end")

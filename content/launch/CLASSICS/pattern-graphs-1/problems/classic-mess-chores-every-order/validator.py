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


n, m = ints(2, 0, 120)
need(1 <= n <= 15, "n out of range")
before = [0] * n
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a != b, "a rule names two different chores")
    before[b - 1] |= 1 << (a - 1)
ways = [0] * (1 << n)
ways[0] = 1
for used in range(1 << n):
    if ways[used]:
        for i in range(n):
            if not used >> i & 1 and before[i] & used == before[i]:
                ways[used | 1 << i] += ways[used]
need(ways[-1] <= 10000, "more than 10000 orders")

need(AT == len(DATA), "extra lines at the end")

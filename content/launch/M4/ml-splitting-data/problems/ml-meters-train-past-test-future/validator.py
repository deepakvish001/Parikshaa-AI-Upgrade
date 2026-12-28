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
total = rounds = 0
for _ in range(t):
    n, first, window, gap, horizon = ints(5, 0, 1000000)
    need(1 <= n <= 40000, "n is from 1 to 40000")
    need(horizon >= 1, "the horizon is at least 1")
    day = ints(n, 0, 1000000)
    need(first <= max(day), "first is not after the last day")
    ints(n, 0, 1000)
    total += n
    rounds += (max(day) - first) // horizon + 1
need(total <= 40000, "the sum of n is at most 40000")
need(rounds <= 20000, "at most 20000 rounds in all")

need(AT == len(DATA), "extra lines at the end")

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
    S, m = ints(2, 1, 50000)
    need(S <= 450, "at most 450 sheds")
    total += m
    ints(m, 1, 1000)
    ints(S, 0, 1000000)
    ints(S, 1, 1000)
    ints(S, 1, 1000)
    belt = ints(S, 0, 1000000)
    need(belt[-1] == 0, "the last belt is 0")
need(total <= 50000, "the sum of m is at most 50000")

need(AT == len(DATA), "extra lines at the end")

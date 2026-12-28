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
    n, E, M = ints(3, 1, 30000)
    need(2 <= E <= 8 and M <= 10, "E from 2 to 8 and M from 1 to 10")
    total += n
    need(total <= 30000, "the sum of n is at most 30000")
    row = line().split()
    need(len(row) == n and all(-100000 <= float(v) <= 100000 for v in row), "n numbers from -100000 to 100000")
    need(all(float(v) != 0 or v[0] != "-" for v in row), "no negative zero")

need(AT == len(DATA), "extra lines at the end")

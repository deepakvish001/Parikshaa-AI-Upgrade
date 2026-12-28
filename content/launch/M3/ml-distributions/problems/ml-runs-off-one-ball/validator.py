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
for _ in range(t):
    k = ints(1, 1, 1000)[0]
    ints(k, -1000, 1000)
    row = line().split()
    need(len(row) == k and all(0 <= float(x) <= 1 for x in row), "k chances from 0 to 1")
    need(all(len(x.partition(".")[2]) <= 6 for x in row), "at most 6 decimals")
    need(sum(round(float(x) * 1000000) for x in row) == 1000000, "the chances add up to 1")

need(AT == len(DATA), "extra lines at the end")

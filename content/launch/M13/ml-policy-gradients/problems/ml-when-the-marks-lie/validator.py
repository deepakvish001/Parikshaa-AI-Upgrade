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
    M, top = line().split()
    need(int(M) >= 1 and 0 < float(top) <= 50, "M or top is out of range")
    for _ in range(int(M)):
        n = ints(1, 1, 30000)[0]
        total += n
        for reach in (700, 100, 1100000):
            row = line().split()
            need(len(row) == n and all(abs(float(x)) <= reach for x in row), "a row has a wrong length or a number out of range")
        need(max(map(float, row)) - min(map(float, row)) <= 2000, "the worths of one message lie too far apart")
need(total <= 30000, "there are at most 30000 replies")

need(AT == len(DATA), "extra lines at the end")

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
    T, K, blank = ints(3, 0, 30000)
    need(T >= 1 and 2 <= K <= 40 and blank < K, "T from 1, K from 2 to 40, blank under K")
    total += T * K
    need(total <= 100000, "the sum of T * K is at most 100000")
    for _ in range(T):
        row = line().split()
        need(len(row) == K and all(-5000 <= float(x) <= 5000 for x in row), "K scores from -5000 to 5000")

need(AT == len(DATA), "extra lines at the end")

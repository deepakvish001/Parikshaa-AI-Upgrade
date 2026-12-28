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


def floats(count, lo, hi):
    row = line().split()
    need(len(row) == count and all(lo <= float(v) <= hi for v in row), "%d numbers from %s to %s" % (count, lo, hi))
    return [float(v) for v in row]


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    N, K, D = ints(3, 1, 200)
    total += K * D + N * D + N * K
    floats(K, -100, 100)
    for _ in range(K):
        need(sum(a * a for a in floats(D, -100, 100)) >= 0.000099, "a row of v is at least 0.01 long")
    for _ in range(N):
        floats(D, -100, 100)
    for _ in range(N):
        floats(K, -10, 10)
need(total <= 60000, "at most 60000 numbers")

need(AT == len(DATA), "extra lines at the end")

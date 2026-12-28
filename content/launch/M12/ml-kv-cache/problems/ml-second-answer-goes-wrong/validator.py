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


def floats(count):
    row = line().split()
    need(len(row) == count and all(abs(float(x)) <= 10 for x in row), "a row of numbers has a wrong length or size")


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, w, d, k, m, c = ints(6, 1, 4000)
    need(w <= 50 and max(d, k, m) <= 8 and d % 2 == 0, "a size is out of range")
    total += n
    need(sum(ints(c, 1, min(n, 1500))) == n, "the chunk sizes add up to n")
    ints(n, 0, w - 1)
    for _ in range(w):
        floats(d)
    for _ in range(2 * d):
        floats(k)
    for _ in range(d):
        floats(m)
need(total <= 4000, "the sum of n is at most 4000")

need(AT == len(DATA), "extra lines at the end")

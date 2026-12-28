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


def bits(count):
    s = line().strip()
    need(len(s) == count and set(s) <= {"0", "1"}, "a row of 0s and 1s of the right length")
    return s


c = ints(1, 1, 60)[0]
pieces = calls = 0
for _ in range(c):
    n, q = ints(2, 1, 500)
    pieces += n
    calls += q
    for _ in range(n):
        bits(n)
    web, sealed = bits(n), bits(n)
    need(all(x + y != "11" for x, y in zip(web, sealed)), "a web piece is never sealed")
    for _ in range(q):
        bits(n)
    bits(q)
    ints(q, -1, 500)
need(pieces <= 1000 and calls <= 1000, "the sums of n and q are at most 1000")

need(AT == len(DATA), "extra lines at the end")

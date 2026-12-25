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


n, q = ints(2, 1, 4 * 10**4)
for i in range(n):
    a, b, c = ints(3, 0, 100)
    need(a >= 1, "a is 0")
    need(a + b + c <= 100, "the chances add up to more than 100")
    need(i > 0 or b == 0, "b of level 0 must be 0")
for _ in range(q):
    s, t = ints(2, 0, n)
    need(s < t, "s must be smaller than t")

need(AT == len(DATA), "extra lines at the end")

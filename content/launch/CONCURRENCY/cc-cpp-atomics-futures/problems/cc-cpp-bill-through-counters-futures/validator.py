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


q = ints(1, 1)[0]
need(q <= 200, "too many bills")
for _ in range(q):
    x, k = ints(2, 0)
    need(x <= 10**12 and 1 <= k <= 8, "bad bill")
    a = list(map(int, line().split()))
    need(len(a) == 2 * k, "bad desks")
    need(all(0 <= c <= 4 for c in a[::2]) and all(abs(v) <= 10**9 for v in a[1::2]), "out of range")

need(AT == len(DATA), "extra lines at the end")

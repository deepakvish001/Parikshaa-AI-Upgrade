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


n, q = ints(2, 1, 5 * 10**4)
need(q <= 2 * 10**4, "q is too large")
ints(n, 1, 10**6)
asked = 0
for _ in range(q):
    a = [int(v) for v in line().split()]
    if a[0] == 1:
        need(len(a) == 4, "bad line")
        need(1 <= a[1] <= a[2] <= n, "bad range")
        need(1 <= a[3] <= 10**6, "bad x")
        asked += 1
    else:
        need(a[0] == 2 and len(a) == 3, "bad line")
        need(1 <= a[1] <= n and 1 <= a[2] <= 10**6, "bad replacement")
need(asked >= 1, "no load event")

need(AT == len(DATA), "extra lines at the end")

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


n, q, C = ints(3, 1, 10**7)
need(n <= 5 * 10**4 and q <= 2 * 10**4, "too large")
ints(n, 0, C)
asked = 0
for _ in range(q):
    a = [int(v) for v in line().split()]
    need(len(a) == (4 if a[0] == 1 else 3) and a[0] in (1, 2), "bad line")
    need(1 <= a[1] <= a[2] <= n, "bad range")
    if a[0] == 1:
        need(-10**7 <= a[3] <= 10**7, "bad x")
    else:
        asked += 1
need(asked >= 1, "no check")

need(AT == len(DATA), "extra lines at the end")

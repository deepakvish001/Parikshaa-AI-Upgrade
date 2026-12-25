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


n, q, k = ints(3, 1)
need(n <= 3 * 10**4 and q <= 3 * 10**4 and 2 <= k <= 6, "sizes")
ints(n, 1, 10**9)
asked = 0
for _ in range(q):
    t, a, b = ints(3, 0, 10**9)
    need(t in (1, 2, 3) and 1 <= a <= n, "type or index")
    if t == 1:
        need(b == 0, "third value of a switch is 0")
    elif t == 2:
        need(b >= 1, "reading")
    else:
        need(a <= b <= n, "range")
        asked += 1
need(asked >= 1, "one walk at least")

need(AT == len(DATA), "extra lines at the end")

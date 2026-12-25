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
ints(n, 1, 10**5)
ints(n, 0, 1)
asked = 0
for _ in range(q):
    t, l, r = ints(3, 1, n if n > 2 else 2)
    need(t <= 2, "bad type")
    need(l <= r <= n, "bad range")
    asked += t == 2
need(asked >= 1, "no question")

need(AT == len(DATA), "extra lines at the end")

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


n, q = ints(2, 1, 3 * 10**4)
ints(n, 0, 10**9)
seen = False
for _ in range(q):
    t, i, x = ints(3, 0, 10**14)
    need(t in (1, 2), "bad type")
    need(1 <= i <= n, "post out of range")
    need(x <= 10**9 if t == 1 else x >= 1, "x out of range")
    seen = seen or t == 2
need(seen, "no request of type 2")

need(AT == len(DATA), "extra lines at the end")

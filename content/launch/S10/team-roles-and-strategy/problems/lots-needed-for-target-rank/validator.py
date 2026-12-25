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


n, m, q = ints(3, 1, 20000)
s, p, t, e = ints(4, 0, 10**12)
need(s <= 100, "s is at most 100")
need(t <= e <= 10**9, "0 <= t <= e <= 10^9")
ints(n, 1, 10**5)
for _ in range(m):
    a, b = ints(2, 0, 10**14)
    need(a <= 20100, "solved is at most 20100")
ints(q, 1, m + 1)

need(AT == len(DATA), "extra lines at the end")

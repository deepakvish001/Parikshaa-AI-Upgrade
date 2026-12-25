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


n, q = ints(2, 1)
need(n <= 1000 and q <= 3000, "n or q is too large")
ints(n, 0, 1000)
for _ in range(q):
    t = list(map(int, line().split()))
    need(len(t) >= 3 and t[0] in (1, 2, 3), "bad kind")
    need(len(t) == (4 if t[0] == 3 else 3), "wrong number of values")
    need(1 <= t[1] <= n and 0 <= t[2] <= 1000, "out of range")
    need(t[0] != 3 or 1 <= t[3] <= n, "j out of range")

need(AT == len(DATA), "extra lines at the end")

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


n, k, q = ints(3, 1)
need(n <= 500000 and q <= 35000, "n or q is too large")
need(k <= min(n, 5000), "k is too large")
ints(k, 1, 10**8)
asked = 0
for _ in range(q):
    e = ints()
    need(e[0] in (1, 2, 3) and len(e) == (3 if e[0] == 2 else 4), "an order is 1 l r x, 2 p c or 3 l r d")
    need(e[0] == 2 or e[1] <= e[2], "l is larger than r")
    need(1 <= e[1] <= n and (e[0] == 2 or e[2] <= n), "a signal's number is out of range")
    need((0 if e[0] == 3 else 1) <= e[-1] <= 10**8, "x, c or d is out of range")
    asked += e[0] == 3
need(asked > 0, "no order of type 3")

need(AT == len(DATA), "extra lines at the end")

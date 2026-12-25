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


k, g, q = ints(3, 1)
n = k * g
need(n <= 400000 and q <= 20000, "n or q is too large")
need(k <= 5000, "k is too large")
ints(k, 0, 50000)
asked = grown = clock = 0
for _ in range(q):
    e = ints()
    need(e[0] in (1, 2, 3) and len(e) == (4 if e[0] == 3 else 5), "an event is 1 t l r x, 2 t l r v or 3 t l r")
    need(clock <= e[1] <= 100000, "the minute goes down or is above 100000")
    clock = e[1]
    need(1 <= e[2] <= e[3] <= n, "1 <= l <= r <= n does not hold")
    need(e[0] != 1 or 0 <= e[4] <= 10**6, "x is out of range")
    if e[0] == 2:
        need(e[4] >= 1, "v is below 1")
        grown += e[4]
    asked += e[0] == 3
need(asked > 0, "no event of type 3")
need(grown <= 50000, "the sum of all v is above 50000")

need(AT == len(DATA), "extra lines at the end")

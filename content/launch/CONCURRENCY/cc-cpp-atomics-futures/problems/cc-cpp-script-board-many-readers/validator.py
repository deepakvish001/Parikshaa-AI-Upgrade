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


n, q = ints(2, 1, 1000)
need(q <= 20, "q too big")
ints(n, -10**9, 10**9)
for _ in range(q):
    w = line().split()
    need(len(w) >= 2 and w[0] in "LAT", "bad request")
    x = [int(s) for s in w[1:]]
    if w[0] == "L":
        need(1 <= x[0] <= 8 and len(x) == x[0] + 1 and all(1 <= i <= n for i in x[1:]), "bad L")
    elif w[0] == "A":
        need(len(x) == 3 and 1 <= x[0] <= 8 and 1 <= x[1] <= n and abs(x[2]) <= 10**9, "bad A")
    else:
        need(len(x) == 3 and 1 <= x[0] <= n and 1 <= x[1] <= n and abs(x[2]) <= 10**9, "bad T")

need(AT == len(DATA), "extra lines at the end")

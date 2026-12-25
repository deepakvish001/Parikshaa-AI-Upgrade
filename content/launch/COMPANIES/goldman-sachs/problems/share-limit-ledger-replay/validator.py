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


n, q, L = ints(3, 1, 10**9)
need(n <= 100000 and q <= 20000, "too large")
ints(n, -10**9, 10**9)
for _ in range(q):
    p = line().split()
    need(len(p) in (3, 4), "bad request")
    w = [int(t) for t in p]
    if w[0] == 1:
        need(len(w) == 3 and 1 <= w[1] <= n and abs(w[2]) <= 10**9, "bad type 1")
    else:
        need(w[0] == 2 and len(w) == 4 and 1 <= w[1] <= w[2] <= n and 0 <= w[3] <= L, "bad type 2")

need(AT == len(DATA), "extra lines at the end")

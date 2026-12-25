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


n, q = ints(2, 1, 2000)
need(n <= 1000, "n")
for _ in range(q):
    p = [int(x) for x in line().split()]
    need(p and p[0] in (1, 2, 3, 4), "op")
    need(len(p) == {1: 4, 2: 3, 3: 3, 4: 1}[p[0]], "length")
    if p[0] == 1:
        need(1 <= p[1] <= p[2] <= n and 1 <= p[3] <= 10**9, "sow")
    if p[0] == 2:
        need(1 <= p[1] <= n and 1 <= p[2] <= 10**9, "water")
    if p[0] == 3:
        need(1 <= p[1] <= n and 1 <= p[2] <= n, "swap")

need(AT == len(DATA), "extra lines at the end")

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


c = ints(1, 1, 60)[0]
sn = sq = 0
for _ in range(c):
    n, q, window = ints(3, 1, 20000)
    need(window <= n, "the window is at most n")
    sn += n
    sq += q
    ints(n, 1, 1000000)
    ints(n, 1, 1000)
    ints(n, 0, 1000)
    for _ in range(q):
        S, T, M, R = ints(4, 0, 20000000)
        need(1 <= S <= 20000 and T >= 1 and 1 <= R <= 20000, "S, T and R are at least 1, S and R at most 20000")
need(sn <= 20000 and sq <= 12000, "the sums of n and q")

need(AT == len(DATA), "extra lines at the end")

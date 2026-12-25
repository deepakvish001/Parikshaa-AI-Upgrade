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


n, q, c = ints(3, 0, 10**6)
need(2 <= n <= 20000, "n")
need(1 <= q <= 20000, "q")
ints(n, 0, 10**9)
ints(n, 0, 10**9)
asked = 0
for _ in range(q):
    t, a, b, d = ints(4, 0, 10**9)
    need(t in (1, 2), "type")
    if t == 1:
        need(1 <= a <= n, "i")
    else:
        need(1 <= a < b <= n and d == 0, "l r 0")
        asked += 1
need(asked > 0, "no question")

need(AT == len(DATA), "extra lines at the end")

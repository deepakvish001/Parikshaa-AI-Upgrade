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


n, m, K = ints(3, 0, 150)
need(1 <= n <= 40, "n must be from 1 to 40")
need(1 <= K <= 20, "K must be from 1 to 20")
for _ in range(n):
    ints(K + 1, 0, 10**9)
for _ in range(m):
    i, j, d, w = ints(4, -20, 10**9)
    need(1 <= i <= n and 1 <= j <= n and i != j, "a link joins two different signals")
    need(-K <= d <= K, "d is from -K to K")
    need(w >= 0, "w is at least 0")

need(AT == len(DATA), "extra lines at the end")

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


t = ints(1, 1, 30)[0]
for _ in range(t):
    S, n, D, d, Q = ints(5, 1, 2000)
    need(S <= 60 and n <= 64 and D <= 16 and d <= 16, "sizes")
    m, lr, T = (float(v) for v in line().split())
    need(0 <= m <= 1 and 0 <= lr <= 1 and 0.05 <= T <= 5, "m, lr, T")
    for k in range(D + 2 * S * n):
        row = [float(v) for v in line().split()]
        need(len(row) == (d if k < D else D) and all(-10 <= v <= 10 for v in row), "numbers from -10 to 10")

need(AT == len(DATA), "extra lines at the end")

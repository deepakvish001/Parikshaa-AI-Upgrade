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


t = ints(1, 1, 25)[0]
for _ in range(t):
    n, V, K = ints(3, 1, 200)
    need(2 <= V <= 6 and K <= 64, "V and K")
    Tt, Ts = (float(v) for v in line().split())
    need(0.02 <= Tt <= 5 and 0.05 <= Ts <= 5, "temperatures")
    for _ in range((2 + V) * n):
        row = [float(v) for v in line().split()]
        need(len(row) == K and all(-100 <= v <= 100 for v in row), "K numbers from -100 to 100")

need(AT == len(DATA), "extra lines at the end")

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


n, q = ints(2, 1, 30000)
if n > 1:
    up = ints(n - 1, 1, 30000)
    for i, p in enumerate(up):
        need(p < i + 2, "parent must be smaller")
asked = 0
for _ in range(q):
    parts = [int(z) for z in line().split()]
    if parts[0] == 2:
        need(len(parts) == 2 and 1 <= parts[1] <= n, "bad question")
        asked += 1
    else:
        need(parts[0] == 1 and len(parts) == 4, "bad operation")
        need(1 <= parts[1] <= n and 1 <= parts[2] <= n, "bad chamber")
        need(1 <= parts[3] <= 10000, "bad x")
need(asked >= 1, "no question")

need(AT == len(DATA), "extra lines at the end")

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


n, close = ints(2, 1, 10**9)
need(n <= 10**5, "n too large")
last = 0
for _ in range(n):
    p = line().split()
    need(len(p) == 3 and p[0] in ("I", "O"), "bad line")
    t, m = int(p[1]), int(p[2])
    need(last <= t <= close, "time out of order or range")
    need(1 <= m <= 10**9, "id out of range")
    last = t

need(AT == len(DATA), "extra lines at the end")

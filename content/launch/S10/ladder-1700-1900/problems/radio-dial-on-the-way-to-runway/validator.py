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


n, m, s, up, down = ints(5, 0, 10**6)
need(1 <= n <= 20000 and m <= 30000 and s >= 1 and up <= 100 and down <= 100, "bad header")
for _ in range(m):
    u, v, t, f = ints(4, 0, 10**9)
    need(1 <= u <= n and 1 <= v <= n and u != v and 1 <= f <= 10**6, "bad taxiway")

need(AT == len(DATA), "extra lines at the end")

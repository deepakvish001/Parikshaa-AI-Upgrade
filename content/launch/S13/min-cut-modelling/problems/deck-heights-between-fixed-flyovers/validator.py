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


n, m = ints(2, 0, 2000)
need(1 <= n <= 400, "n must be from 1 to 400")
h = ints(n, -1, 10**9)
need(len(set(h) - {-1}) <= 16, "at most 16 different built heights")
for _ in range(m):
    u, v, up, down = ints(4, 0, 1000)
    need(1 <= u <= n and 1 <= v <= n and u != v, "a ramp joins two different junctions")

need(AT == len(DATA), "extra lines at the end")

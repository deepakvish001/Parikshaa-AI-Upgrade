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


n, q = ints(2, 1)
need(n <= 1000 and q <= 2000, "n or q is too large")
for _ in range(n):
    name, r, b = line().split()
    need(0 <= int(r) <= 1000000 and 0 <= int(b) <= 1000000, "runs or balls out of range")
    need(int(b) > 0 or int(r) == 0, "runs without a ball")
for _ in range(q):
    p = line().split()
    need(p[0] in ("s", "b", "f", "v") and len(p) == (2 if p[0] == "s" else 3), "bad command")
    need(1 <= int(p[1]) <= n, "bad batter")
    if p[0] == "b":
        need(0 <= int(p[2]) <= 6, "bad runs")
    if p[0] in ("f", "v"):
        need(1 <= int(p[2]) <= n, "bad batter")

need(AT == len(DATA), "extra lines at the end")

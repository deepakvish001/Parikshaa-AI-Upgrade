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
    p = line().split()
    need(p and p[0] in ("C", "S") and len(p) == (2 if p[0] == "C" else 4) and all(x.isdigit() for x in p[1:]), "bad member")
    need(1 <= int(p[1]) <= 1000 and all(int(x) <= 100 for x in p[2:]), "bad value")
for _ in range(q):
    i, d = ints(2, 1)
    need(i <= n and d <= 100, "bad question")

need(AT == len(DATA), "extra lines at the end")

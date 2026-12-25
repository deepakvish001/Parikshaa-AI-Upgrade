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


n, q, C = ints(3, 1, 10**9)
need(n <= 50000 and q <= 50000, "n or q too large")
ints(n, -10**9, 10**9)
asked = 0
for _ in range(q):
    e = [int(v) for v in line().split()]
    need(e[0] in (1, 2), "bad kind")
    if e[0] == 1:
        need(len(e) == 3 and 1 <= e[1] <= n and abs(e[2]) <= 10**9, "bad update")
    else:
        need(len(e) == 4 and 1 <= e[1] <= e[2] <= n and 0 <= e[3] <= C, "bad walk")
        asked += 1
need(asked >= 1, "no walk")

need(AT == len(DATA), "extra lines at the end")

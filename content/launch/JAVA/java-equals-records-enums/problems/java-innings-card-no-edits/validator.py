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


n, m, q = ints(3, 1)
need(n <= 120000 and m <= 11 and q <= 60000, "too large")
ints(n, 0, 6)
def name(s):
    need(1 <= len(s) <= 8 and s.isalpha() and s.islower(), "bad name")
p = line().split()
need(len(p) == m, "wrong number of names")
for s in p:
    name(s)
versions = 1
heavy = 0
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("1", "2", "3", "4", "5", "6", "7"), "bad request")
    t = int(p[0])
    need(len(p) == [0, 3, 2, 3, 4, 3, 1, 4][t], "wrong length")
    if t in (1, 2, 4, 5, 7):
        need(1 <= int(p[1]) <= versions, "no such innings")
    if t in (1, 4, 7):
        need(0 <= int(p[2]) < n, "bad ball")
    if t == 3:
        need(0 <= int(p[1]) < n and 0 <= int(p[2]) <= 6, "bad change")
    if t in (4, 7):
        need(0 <= int(p[3]) <= 6, "bad runs")
    if t == 5:
        name(p[2])
    if t >= 5:
        heavy += 1
    if t >= 6:
        versions += 1
need(heavy <= 40, "too many heavy requests")

need(AT == len(DATA), "extra lines at the end")

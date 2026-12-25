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


q, = ints(1, 1)
need(q <= 60000, "q is too large")
n = 0
c = 0
for _ in range(q):
    p = line().split()
    k = int(p[0])
    need(k in (1, 2, 3, 4, 5), "bad kind")
    if k in (2, 3, 5):
        need(0 <= int(p[1]) < n, "bad index")
    if k in (1, 2):
        need(1 <= len(p[-1]) <= 20 and p[-1].isalpha() and p[-1].islower(), "bad title")
    n += (k == 1) - (k == 3)
    c += k == 4
need(c <= 20, "too many copies")

need(AT == len(DATA), "extra lines at the end")

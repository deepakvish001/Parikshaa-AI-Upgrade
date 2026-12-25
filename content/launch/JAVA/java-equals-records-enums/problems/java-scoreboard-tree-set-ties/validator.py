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
def score(n, r, b):
    need(1 <= len(n) <= 6 and n.isalpha() and n.islower(), "bad name")
    need(0 <= int(r) <= 1000 and 0 <= int(b) <= 1000, "bad score")
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("1", "2", "3", "4"), "bad request")
    need(len(p) == {"1": 4, "2": 2, "3": 2, "4": 7}[p[0]], "wrong length")
    if p[0] == "1":
        score(*p[1:])
    elif p[0] == "4":
        score(*p[1:4])
        score(*p[4:])
    else:
        need(1 <= len(p[1]) <= 6 and p[1].isalpha() and p[1].islower(), "bad name")

need(AT == len(DATA), "extra lines at the end")

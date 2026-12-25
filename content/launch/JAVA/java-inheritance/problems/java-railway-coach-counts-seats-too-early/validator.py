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
need(n <= 30000 and q <= 60000, "n or q is too large")

def num(s, lo, hi):
    need(s.isdigit() and lo <= int(s) <= hi, "bad number")

for _ in range(n):
    p = line().split()
    need(p and len(p) == {"C": 2, "S": 3, "H": 3}.get(p[0], 0), "bad coach")
    num(p[1], 1, 1000)
    if len(p) == 3:
        num(p[2], 0, 5)
asks = 0
for _ in range(q):
    p = line().split()
    need(p and len(p) == {"u": 3, "s": 2, "g": 1}.get(p[0], 0), "bad line")
    if len(p) > 1:
        num(p[1], 1, n)
    if len(p) > 2:
        num(p[2], 0, 5)
    asks += p[0] != "u"
need(asks >= 1, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")

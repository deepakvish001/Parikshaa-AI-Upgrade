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
for _ in range(n):
    p = line().split()
    need(len(p) == {"C": 2, "A": 3}.get(p[0] if p else "", 0), "bad coach")
    need(all(x.isdigit() and int(x) <= 1000000 for x in p[1:]), "bad rate")
asks = 0
for _ in range(q):
    p = line().split()
    need(len(p) == {"r": 3, "a": 3, "s": 2, "t": 1}.get(p[0] if p else "", 0), "bad line")
    if len(p) > 1:
        need(p[1].isdigit() and 1 <= int(p[1]) <= n, "bad coach number")
    if len(p) > 2:
        need(p[2].isdigit() and int(p[2]) <= 1000000, "bad value")
    asks += p[0] in ("s", "t")
need(asks >= 1, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")

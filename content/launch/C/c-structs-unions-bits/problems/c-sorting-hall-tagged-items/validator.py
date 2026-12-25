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


n, q = ints(2, 0)
need(1 <= n <= 1000 and q <= 5000, "n or q out of range")

def num(s, hi):
    need(s.isdigit() and 1 <= int(s) <= hi, "bad number")

for _ in range(n):
    p = line().split()
    need(p and p[0] in ("L", "P", "M") and len(p) == {"L": 2, "P": 5, "M": 2}[p[0]], "bad item")
    if p[0] == "L":
        num(p[1], 100000)
    elif p[0] == "M":
        num(p[1], 10**12)
    else:
        for x in p[1:4]:
            num(x, 100)
        num(p[4], 100000)
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("F", "Q", "B", "T") and len(p) == {"F": 2, "Q": 3, "B": 5, "T": 1}[p[0]], "bad command")
    if p[0] != "T":
        num(p[1], n)
    if p[0] == "Q":
        num(p[2], 100000)
    if p[0] == "B":
        for x in p[2:]:
            num(x, 100)

need(AT == len(DATA), "extra lines at the end")

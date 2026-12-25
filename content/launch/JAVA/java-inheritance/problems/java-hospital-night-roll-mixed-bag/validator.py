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
    need(s.lstrip("-").isdigit() and lo <= int(s) <= hi, "bad number")

def item(p):
    size = {"N": 2, "S": 3, "D": 3, "I": 2, "W": 2, "P": 1, "Z": 1}
    need(p and len(p) == size.get(p[0], 0), "bad item")
    if p[0] in "NS":
        for s in p[1:]:
            num(s, 0, 1000)
    elif p[0] == "D":
        num(p[1], 0, 1)
        num(p[2], 0, 1000)
    elif p[0] == "I":
        num(p[1], -1000000, 1000000)
    elif p[0] == "W":
        need(len(p[1]) <= 10 and p[1].isalpha() and p[1].islower(), "bad word")

for _ in range(n):
    item(line().split())
asks = 0
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("r", "p", "t"), "bad line")
    if p[0] == "t":
        need(len(p) == 1, "bad total")
    else:
        need(len(p) >= 2, "no place")
        num(p[1], 1, n)
        if p[0] == "p":
            need(len(p) == 2, "bad line")
        else:
            item(p[2:])
    asks += p[0] != "r"
need(asks >= 1, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")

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


q = ints(1, 1, 3000)[0]
bt = []
pt = []
shown = 0
def w(s):
    return 1 <= len(s) <= 6 and all("a" <= c <= "z" for c in s)
for _ in range(q):
    p = line().split()
    op = p[0]
    if op == "B":
        need(len(p) == 2 and w(p[1]), "B")
        bt.append(0)
    elif op == "V":
        need(len(p) == 3 and 1 <= int(p[1]) <= len(bt) and 0 <= int(p[2]) <= 10**6, "V")
    elif op == "T":
        need(len(p) == 3 and 1 <= int(p[1]) <= len(bt) and w(p[2]), "T")
        bt[int(p[1]) - 1] += 1
        need(bt[int(p[1]) - 1] <= 8, "tags")
    elif op == "X":
        need(len(p) == 2 and 1 <= int(p[1]) <= len(bt), "X")
        pt.append(bt[int(p[1]) - 1])
    elif op == "W":
        need(len(p) == 3 and 1 <= int(p[1]) <= len(pt) and w(p[2]), "W")
        pt.append(pt[int(p[1]) - 1] + 1)
        need(pt[-1] <= 8, "tags")
    else:
        need(op == "S" and len(p) == 2 and 1 <= int(p[1]) <= len(pt), "S")
        shown += 1
need(shown >= 1, "nothing printed")

need(AT == len(DATA), "extra lines at the end")

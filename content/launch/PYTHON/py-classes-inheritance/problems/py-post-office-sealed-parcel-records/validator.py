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


q = int(line())
need(1 <= q <= 2000, "q out of range")
total = orders = 0
def word(w):
    return 1 <= len(w) <= 6 and all("a" <= c <= "z" for c in w)
for _ in range(q):
    p = line().split()
    need(len(p) > 0, "empty query")
    if p[0] == "ADD":
        need(len(p) == 5 and 1 <= int(p[1]) <= 1000 and 1 <= int(p[2]) <= 100000 and word(p[3]) and word(p[4]), "bad record")
        total += 1
        need(total <= 300, "too many records")
    elif p[0] in ("ORDER", "FIRST"):
        need(len(p) == 1, "bad query")
        orders += p[0] == "ORDER"
        need(orders <= 50, "too many ORDER lines")
    else:
        need(p[0] in ("CMP", "SET", "MOVE") and len(p) == 3 and 1 <= int(p[1]) <= total, "bad query")
        top = total if p[0] == "CMP" else 100000 if p[0] == "SET" else 1000
        need(1 <= int(p[2]) <= top, "number out of range")

need(AT == len(DATA), "extra lines at the end")

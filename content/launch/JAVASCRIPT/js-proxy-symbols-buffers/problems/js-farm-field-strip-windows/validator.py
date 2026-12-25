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
need(n <= 50 and q <= 2000, "n or q is too large")
count = 1
def number(s):
    v = float(s)
    need(abs(v) <= 1000 and v * 2 == int(v * 2), "x is out of range")
for _ in range(q):
    p = line().split()
    op = p[0]
    if op == "LAND":
        need(len(p) == 1, "bad LAND")
        continue
    need(op in ("SUB", "COPY", "SET", "GET", "HAS", "WATER", "SHOW", "TAG"), "unknown command")
    need(1 <= int(p[1]) <= count, "no such strip")
    if op in ("SUB", "COPY"):
        if op == "SUB":
            need(-200 <= int(p[2]) <= 200 and -200 <= int(p[3]) <= 200, "a or b is out of range")
        count += 1
    elif op in ("SET", "GET", "HAS"):
        need(-200 <= int(p[2]) <= 200, "k is out of range")
        if op == "SET":
            number(p[3])
    elif op == "WATER":
        number(p[2])

need(AT == len(DATA), "extra lines at the end")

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


a = line().split()
need(len(a) == 3, "bad first line")
rows, cols, q = map(int, a)
need(1 <= rows <= 50 and 1 <= cols <= 50 and 0 <= q <= 2000, "out of range")
for _ in range(q):
    p = line().split()
    need(len(p) == 3 and 1 <= int(p[0]) <= rows and 1 <= int(p[1]) <= cols, "bad booking")
    need(len(p[2]) == 1 and "A" <= p[2] <= "Z", "bad letter")

need(AT == len(DATA), "extra lines at the end")

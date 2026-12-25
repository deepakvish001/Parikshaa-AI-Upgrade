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


m, q = ints(2, 1)
need(m <= 10 and q <= 80000, "m or q is too large")
ints(m, 1, 80000)
forks = 0
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("1", "2", "3"), "unknown command")
    need(len(p) == (2 if p[0] == "2" else 3), "wrong number of words")
    need(1 <= int(p[1]) <= m, "no such meter")
    if p[0] == "1":
        need(abs(int(p[2])) <= 10 ** 9, "x out of range")
    if p[0] == "3":
        need(1 <= int(p[2]) <= m, "no such meter")
        forks += 1
need(forks <= 10, "too many copies")

need(AT == len(DATA), "extra lines at the end")

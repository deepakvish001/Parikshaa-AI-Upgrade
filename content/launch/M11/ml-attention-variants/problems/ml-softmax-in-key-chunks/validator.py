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


t = ints(1, 1, 60)[0]
queries = keys = 0
for _ in range(t):
    m, d, e, p = ints(4, 1, 1500)
    need(d <= 2 and e <= 2 and p <= 300, "sizes within the limits")
    queries += m
    for _ in range(m):
        row = line().split()
        need(len(row) == d and all(-100 <= float(x) <= 100 for x in row), "a query of numbers from -100 to 100")
    depth = here = 0
    for _ in range(p):
        c, j = ints(2, 0, 1000)
        depth += 1
        need(j < depth, "fewer merges than states")
        depth -= j
        here += c
        for _ in range(c):
            row = line().split()
            need(len(row) == d + e and all(-100 <= float(x) <= 100 for x in row), "a key and its value, numbers from -100 to 100")
    need(1 <= here <= 20000, "a case has 1 to 20000 keys")
    keys += here
need(queries <= 3000 and keys <= 30000, "at most 3000 queries and 30000 keys in all")

need(AT == len(DATA), "extra lines at the end")

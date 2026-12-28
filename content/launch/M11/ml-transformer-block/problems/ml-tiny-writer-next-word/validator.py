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


t = ints(1, 1, 30)[0]
total = 0
for _ in range(t):
    V, C, d, heads, L, q = ints(6, 1, 300)
    need(V >= 2 and C <= 64 and d <= 32 and d % heads == 0 and L <= 6 and q <= 40, "a size is out of range")
    count = V * d + C * d + L * (12 * d * d + 13 * d) + 2 * d
    total += count
    row = line().split()
    need(len(row) == count and all(-5 <= float(x) <= 5 for x in row), "flat has a wrong length or a weight out of range")
    for _ in range(q):
        r = ints(None, 0, 300)
        need(len(r) >= 3 and len(r) == r[0] + 2 and r[0] <= 100, "a text has a wrong length")
        need(1 <= r[1] <= min(V, 10) and all(x < V for x in r[2:]), "k or a word number is out of range")
need(total <= 62000, "all weights together are at most 62000")

need(AT == len(DATA), "extra lines at the end")

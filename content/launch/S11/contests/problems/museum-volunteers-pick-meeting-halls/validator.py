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


n, q = ints(2, 1, 8 * 10**4)
need(q <= 2 * 10**4, "q too large")
s = line().split()
need(len(s) == n - 1, "wrong number of parents")
for i, x in enumerate(s):
    need(x.isdigit() and 1 <= int(x) < i + 2, "bad parent")
used = 0
for _ in range(q):
    row = [int(x) for x in line().split()]
    need(len(row) >= 2 and row[0] == len(row) - 1, "bad shift line")
    g = row[1:]
    need(len(set(g)) == len(g) and all(1 <= h <= n for h in g), "halls must be different and in range")
    used += len(g)
need(used <= 6 * 10**4, "too many volunteers")

need(AT == len(DATA), "extra lines at the end")

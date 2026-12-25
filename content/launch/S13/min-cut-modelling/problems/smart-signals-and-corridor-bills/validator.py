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


n, q = ints(2, 0, 100)
need(n >= 1, "n must be at least 1")
need(q <= 30, "q must be at most 30")
ints(n, 0, 10**9)
ints(n, 0, 10**9)
for _ in range(q):
    row = line().split()
    need(all(x.isdigit() for x in row) and row, "a corridor line has whole numbers")
    row = [int(x) for x in row]
    z = row[0]
    need(1 <= z <= min(n, 20), "z must be from 1 to min(n, 20)")
    need(len(row) == z + 1, "a corridor line has z and then z signals")
    need(len(set(row[1:])) == z and all(1 <= v <= n for v in row[1:]), "the signals of a corridor are different")
    g = ints(z + 1, 0, 10**9)
    need(all(2 * g[k] >= g[k - 1] + g[k + 1] for k in range(1, z)), "a price list may bend only downward")

need(AT == len(DATA), "extra lines at the end")

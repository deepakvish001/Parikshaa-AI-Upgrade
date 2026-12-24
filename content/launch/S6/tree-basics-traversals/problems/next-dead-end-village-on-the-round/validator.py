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


m = ints(1, 1, 100000)[0]
a = ints(m, -1, 99999)
need(a[0] != -1, "the top node is missing")
need(a[-1] != -1, "there is no -1 at the end")
nodes = 1
for i in range(1, m):
    need(i <= 2 * nodes, "an entry has no parent")
    if a[i] != -1:
        need(a[i] >= 1, "a value is too small")
        nodes += 1
need(nodes <= 50000, "too many nodes")
seen = [x for x in a if x != -1]
need(len(seen) == len(set(seen)), "values must be different")
q = ints(1, 1, 50000)[0]
have = set(seen)
for x in ints(q, 1, 99999):
    need(x in have, "a query is not in the tree")

need(AT == len(DATA), "extra lines at the end")

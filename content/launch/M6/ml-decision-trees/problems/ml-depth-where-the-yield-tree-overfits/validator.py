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
all_nodes = all_farms = 0
for _ in range(t):
    k, p, n, m = ints(4, 1, 20000)
    need(k <= 3999 and k % 2 == 1 and p <= 6, "nodes is odd and at most 3999, p at most 6")
    all_nodes += k
    all_farms += n + m
    kids, parents = {}, 0
    for i in range(k):
        f, cut, l, r, v = line().split()
        f, l, r = int(f), int(l), int(r)
        need(0 <= float(v) <= 100 and abs(float(cut)) <= 1000, "a value or a threshold is out of range")
        if l < 0:
            need(l == r == f == -1 and float(cut) == 0, "a leaf is -1 0 -1 -1")
        else:
            need(0 <= f < p and 0 < l < k and 0 < r < k and l != r, "an inner node has a feature and two children")
            kids[i] = (l, r)
    seen, stack = {0}, [(0, 0)]
    while stack:
        i, d = stack.pop()
        need(d <= 200, "the depth is at most 200")
        for c in kids.get(i, ()):
            need(c not in seen, "a node has one parent")
            seen.add(c)
            stack.append((c, d + 1))
    need(len(seen) == k, "every node hangs under the root")
    for _ in range(n + m):
        row = [float(v) for v in line().split()]
        need(len(row) == p + 1 and all(abs(v) <= 1000 for v in row[:p]) and 0 <= row[p] <= 100, "p features and a yield")
need(all_nodes <= 6000, "the sum of nodes is at most 6000")
need(all_farms <= 20000, "the sum of farms is at most 20000")

need(AT == len(DATA), "extra lines at the end")

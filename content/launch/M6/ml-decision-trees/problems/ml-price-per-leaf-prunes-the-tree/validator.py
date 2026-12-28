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
all_nodes = all_asked = 0
for _ in range(t):
    k, q = ints(2, 1, 20000)
    need(k <= 3999 and k % 2 == 1, "nodes is odd and at most 3999")
    all_nodes += k
    all_asked += q
    rows = [ints(3, -1, 1000000) for _ in range(k)]
    seen, stack = {0}, [0]
    while stack:
        l, r, c = rows[stack.pop()]
        need(c >= 0, "a cost is at least 0")
        if l < 0 or r < 0:
            need(l == r == -1, "a leaf is -1 -1")
            continue
        need(l < k and r < k and l != r and l not in seen and r not in seen, "two children with one parent each")
        need(c >= rows[l][2] + rows[r][2], "a node costs at least its children together")
        seen |= {l, r}
        stack += [l, r]
    need(len(seen) == k, "every node hangs under the root")
    asked = line().split()
    need(len(asked) == q and all(0 <= float(a) <= 1000000 for a in asked), "q prices from 0 to 1000000")
need(all_nodes <= 6000, "the sum of nodes is at most 6000")
need(all_asked <= 20000, "the sum of q is at most 20000")

need(AT == len(DATA), "extra lines at the end")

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


n, start, x = ints(3, -10**6, 10**6)
need(1 <= n <= 5 * 10**4 and 1 <= start <= n, "n or start out of range")
val = ints(n, -10**6, 10**6)
after = ints(n, 1, n)
node, seen, ring = start, set(), []
for _ in range(n):
    need(node not in seen, "after does not form one ring")
    seen.add(node)
    ring.append(val[node - 1])
    node = after[node - 1]
need(node == start, "after does not return to start")
need(sum(1 for i in range(n) if ring[i] > ring[(i + 1) % n]) <= 1, "the ring is not in order")

need(AT == len(DATA), "extra lines at the end")

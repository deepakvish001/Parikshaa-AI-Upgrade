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


n, limit, head = ints(3, 1, 10**11)
need(n <= 50000, "n is too large")
need(head <= n, "head must be a crate")
ints(n, 1, 10**6)
nxt = ints(n, 0, n)
seen = set()
node = head
while node:
    need(node not in seen, "the chain has a cycle")
    seen.add(node)
    node = nxt[node - 1]
need(len(seen) == n, "the chain must visit every crate")

need(AT == len(DATA), "extra lines at the end")

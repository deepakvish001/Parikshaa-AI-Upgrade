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


n = ints(1, 2, 30000)[0]
rows = []
for i in range(n):
    v, l, r = ints(3, 0, 10**9)
    need(v >= 1, "number must be positive")
    need(0 <= l <= n and 0 <= r <= n and l != 1 and r != 1, "bad child")
    rows.append((v, l, r))
order, stack, x, seen = [], [], 1, set()
while stack or x:
    while x:
        need(x not in seen, "not a tree")
        seen.add(x)
        stack.append(x)
        x = rows[x - 1][1]
    x = stack.pop()
    order.append(rows[x - 1][0])
    x = rows[x - 1][2]
need(len(seen) == n, "not connected")
good = sorted(order)
need(len(set(good)) == n, "numbers repeat")
need(sum(1 for p, q in zip(order, good) if p != q) == 2, "not exactly two numbers exchanged")

need(AT == len(DATA), "extra lines at the end")

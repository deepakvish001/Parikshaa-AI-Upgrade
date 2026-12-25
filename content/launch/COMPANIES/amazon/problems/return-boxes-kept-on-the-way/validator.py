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


n, k = ints(2, 1, 10**6)
need(n <= 40000, "n too large")
if n > 1:
    par = ints(n - 1, 1, n)
    ints(n - 1, 1, 100)
else:
    par = []
    need(line().strip() == "" and line().strip() == "", "expected two empty lines")
ints(n, 0, 10**4)
ints(n, 0, 10**6)
kids = [[] for _ in range(n + 1)]
for i, p in enumerate(par):
    kids[p].append(i + 2)
order = [1]
for u in order:
    order.extend(kids[u])
    need(len(order) <= n, "not a tree")
need(len(order) == n, "not a tree")

need(AT == len(DATA), "extra lines at the end")

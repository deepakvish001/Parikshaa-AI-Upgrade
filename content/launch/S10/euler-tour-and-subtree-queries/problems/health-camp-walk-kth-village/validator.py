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


n, q = ints(2, 1, 50000)
need(n >= 2 and q <= 40000, "sizes")
par = [0, 0] + ints(n - 1, 1, n)
kids = [[] for _ in range(n + 1)]
for v in range(2, n + 1):
    kids[par[v]].append(v)
todo = [1]
seen = 0
while todo:
    v = todo.pop()
    seen += 1
    todo.extend(kids[v])
need(seen == n, "not a tree rooted at 1")
asked = False
for _ in range(q):
    kind, x = ints(2, 1, n)
    need(kind in (1, 2), "bad event")
    need(kind == 2 or x >= 2, "village 1 has no road up")
    asked = asked or kind == 2
need(asked, "no type 2 event")

need(AT == len(DATA), "extra lines at the end")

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


n = ints(1, 1, 5 * 10**4)[0]
ints(n, 1, 10**6)
a = ints(n, 0, n)
s = ints(n, 0, n)
used = [False] * (n + 1)
for v in a + s:
    if v:
        need(v != 1, "no link may point to entry 1")
        need(not used[v], f"entry {v} is linked twice")
        used[v] = True
seen, todo = 0, [1]
while todo:
    u = todo.pop()
    seen += 1
    need(seen <= n, "the links form a loop")
    for v in (a[u - 1], s[u - 1]):
        if v:
            todo.append(v)
need(seen == n, "every entry must be reached from entry 1")

need(AT == len(DATA), "extra lines at the end")

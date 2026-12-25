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


n = ints(1, 1, 4 * 10**4)[0]
ints(n, 0, n)
ints(n, 1, 10**9)
root = list(range(n + 1))


def top_of(x):
    while root[x] != x:
        root[x] = root[root[x]]
        x = root[x]
    return x


for _ in range(n - 1):
    a, b = ints(2, 1, n)
    x, y = top_of(a), top_of(b)
    need(x != y, "the friendships must connect everyone without a cycle")
    root[x] = y

need(AT == len(DATA), "extra lines at the end")

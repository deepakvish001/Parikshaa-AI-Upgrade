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


n, s = ints(2, 0, 10**9)
need(1 <= n <= 4 * 10**4, "n out of range")
root = list(range(100001))


def top(x):
    while root[x] != x:
        root[x] = root[root[x]]
        x = root[x]
    return x


def join(a, b):
    need(top(a) != top(b), "the pipes are not a tree")
    root[top(a)] = top(b)
for _ in range(n - 1):
    a, b, w = ints(3, -10000, 4 * 10**4)
    need(1 <= a <= n and 1 <= b <= n and w <= 10000, "a pipe is out of range")
    join(a, b)

need(AT == len(DATA), "extra lines at the end")

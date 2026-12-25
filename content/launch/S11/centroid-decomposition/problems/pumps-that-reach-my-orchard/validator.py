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


n, q = ints(2, 1, 4 * 10**4)
need(n <= 3 * 10**4, "n out of range")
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
    a, b = ints(2, 1, n)
    join(a, b)
asked = False
for _ in range(q):
    row = ints(None, 0, 3 * 10**4)
    need(row[0] in (1, 2, 3) and len(row) == (3 if row[0] == 1 else 2), "a bad event")
    need(1 <= row[1] <= n and (row[0] != 1 or row[2] <= n), "an event is out of range")
    asked = asked or row[0] == 3
need(asked, "no query of type 3")

need(AT == len(DATA), "extra lines at the end")

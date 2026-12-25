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


n, m = ints(2, 1, 10**5)
need(2 <= n <= 5 * 10**4, "n")
need(n - 1 <= m <= 6 * 10**4, "m")
kind = line().strip()
need(len(kind) == n and set(kind) <= set("KS."), "junction string")
root = list(range(n + 1))
parts = n
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a != b, "a road joins two junctions")
    while root[a] != a:
        root[a] = root[root[a]]
        a = root[a]
    while root[b] != b:
        root[b] = root[root[b]]
        b = root[b]
    if a != b:
        root[a] = b
        parts -= 1
need(parts == 1, "not connected")

need(AT == len(DATA), "extra lines at the end")

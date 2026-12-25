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


n, k = ints(2, -10**9, 10**9)
need(1 <= n <= 40000, "n out of range")
LIMIT = 1000
used = [0] * (n + 1)
for i in range(1, n + 1):
    v, a, b = ints(3, -10**9, 10**9)
    need(-LIMIT <= v <= LIMIT, "value out of range")
    for c in (a, b):
        need(c == 0 or i < c <= n, "a child number must be larger than its parent, or 0")
        if c:
            need(used[c] == 0, "a node has two parents")
            used[c] = 1
need(sum(used) == n - 1, "every node except 1 needs one parent")

need(AT == len(DATA), "extra lines at the end")

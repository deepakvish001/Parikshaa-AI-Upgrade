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


n, q = ints(2, 1, 20000)
ints(n, 1, 10**9)
if n > 1:
    p = ints(n - 1, 1)
    for i, x in enumerate(p):
        need(x < i + 2, "a parent must be older than its mould")
for _ in range(q):
    u, v, a, b = ints(4, 1)
    need(u <= n and v <= n, "mould number out of range")
    need(a <= 10**4 and b <= 10**4, "price out of range")

need(AT == len(DATA), "extra lines at the end")

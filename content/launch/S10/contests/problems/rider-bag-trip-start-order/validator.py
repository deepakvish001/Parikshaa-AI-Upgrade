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


n, K, q = ints(3, 1, 60000)
need(K <= 10, "K too large")
ints(n, 1, K)
asked = 0
for _ in range(q):
    kind, a, b = ints(3, 1, n if n > 10 else 60000)
    need(kind in (1, 2), "kind must be 1 or 2")
    need(a <= n, "position out of range")
    if kind == 1:
        need(b <= K, "x out of range")
    else:
        need(b <= n, "t out of range")
        asked += 1
need(asked > 0, "no query of kind 2")

need(AT == len(DATA), "extra lines at the end")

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


n, q, b = ints(3, 1, 2 * 10**4)
need(b <= 20, "b at most 20")
ints(n, 0, (1 << b) - 1)
asked = 0
for _ in range(q):
    t, x, y = ints(3, 0, 1 << 20)
    need(t in (1, 2) and 1 <= x <= n, "type or index")
    if t == 1:
        need(y < (1 << b), "box value")
    else:
        need(x <= y <= n, "range")
        asked += 1
need(asked >= 1, "one question at least")

need(AT == len(DATA), "extra lines at the end")

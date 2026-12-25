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


t, = ints(1, 1, 100)
total_n = total_q = 0
for _ in range(t):
    n, q, g = map(int, line().split())
    need(n >= 1 and q >= 1 and 0 <= g <= 10**9, "bad header")
    total_n += n
    total_q += q
    need(total_n <= 25000 and total_q <= 25000, "too much")
    come = ints(n, 0, 10**9)
    go = ints(n, 0, 10**9)
    need(all(x < y for x, y in zip(come, go)), "car leaves before it comes")
    a = ints(q, 0, 10**9)
    b = ints(q, 0, 10**9)
    need(all(x < y for x, y in zip(a, b)), "empty range")

need(AT == len(DATA), "extra lines at the end")

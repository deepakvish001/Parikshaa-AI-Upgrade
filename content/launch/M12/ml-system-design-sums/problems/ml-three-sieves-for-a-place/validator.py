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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    q, n, x, y, show = ints(5, 1, 2000)
    need(q <= 200 and x <= 8 and y <= 8 and show <= n, "q, x, y or show out of range")
    total += q * n
    base, c1, c2, budget = ints(4, 0, 10 ** 9)
    need(base <= 10 ** 6 and 1 <= c1 <= 10 ** 5 and 1 <= c2 <= 10 ** 5, "times out of range")
    for many in (x, y):
        row = ints(many, 1, n)
        need(all(u < v for u, v in zip(row, row[1:])), "sizes must rise")
    ints(q, 0, n - 1)
    for _ in range(3 * q):
        ints(n, 0, 9999)
need(total <= 40000, "the sum of q n is at most 40000")

need(AT == len(DATA), "extra lines at the end")

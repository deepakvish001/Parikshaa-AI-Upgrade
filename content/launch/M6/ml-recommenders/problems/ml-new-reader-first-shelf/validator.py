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
rows = shelf = 0
for _ in range(t):
    n, b, m, k = ints(4, 0, 80000)
    need(n >= 1 and 1 <= k <= b <= 20000 and m <= 1000, "sizes in range")
    rows += n
    shelf += b
    ints(n, 0, b - 1)
    ints(n, 1, 5)
need(rows <= 80000 and shelf <= 20000, "the sums of n and n_books")

need(AT == len(DATA), "extra lines at the end")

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


t = ints(1, 1, 50)[0]
total = 0
for _ in range(t):
    M, n = ints(2, 1, 4000)
    need(n <= 6, "n is at most 6")
    total += M
    for _ in range(M):
        row = ints(2 + n * n, -1, 1)
        need(row[0] != 0, "the mover is 1 or -1")
        tried = ints(n * n + 1, 0, 1000)
        need(sum(tried) >= 1, "at least one visit")
        need(all(v == 0 or x == 0 for x, v in zip(row[2:], tried)), "no visits on a cell with a stone")
need(total <= 4000, "the sum of M is at most 4000")

need(AT == len(DATA), "extra lines at the end")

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
pt = it = 0
for _ in range(t):
    P, Q, m, tau = ints(4, 1, 2000)
    need(m <= 5 and tau <= 100, "m at most 5, tau at most 100")
    for _ in range(P):
        row = ints(None, 0, 5000)
        need(1 <= row[0] <= 5000 and len(row) == row[0] + 1, "a page: its length, then that many tokens")
        need(max(row[1:]) <= 999, "tokens from 0 to 999")
        pt += row[0]
    for _ in range(Q):
        row = ints(None, 0, 999)
        need(row[0] <= 1 and m <= row[1] <= 200 and len(row) == row[1] + 2, "an item: right, its length from m to 200, then the tokens")
        it += row[1]
need(pt <= 200000 and it <= 100000, "too many tokens")

need(AT == len(DATA), "extra lines at the end")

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
    head = line().split()
    need(len(head) == 7, "seven numbers in the first line of a case")
    O, C, kh, kw, n, m = map(int, head[:6])
    need(1 <= O <= 32 and 1 <= C <= 32 and 1 <= n <= 512 and 1 <= m <= 512, "sizes in range")
    need(1 <= kh <= min(n, 16) and 1 <= kw <= min(m, 16), "the stencil fits into the pattern")
    need(0.1 <= float(head[6]) <= 100, "bound from 0.1 to 100")
    total += O * C * n * m
    need(total <= 300000, "the sum of O * C * n * m is at most 300000")
    for _ in range(O * C * kh):
        row = line().split()
        need(len(row) == kw and all(-10 <= float(v) <= 10 for v in row), "kw numbers from -10 to 10")

need(AT == len(DATA), "extra lines at the end")

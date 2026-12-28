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


t = ints(1, 1, 40)[0]
total = 0


def rows(n, count, top):
    for _ in range(n):
        row = line().split()
        need(len(row) == count and all(-top <= float(x) <= top for x in row), "a row has a wrong length or a number out of range")


for _ in range(t):
    B, T, S, d, heads, m = ints(6, 1, 150)
    need(B <= 8 and d <= 32 and m <= 64 and d % heads == 0, "a size is out of range")
    total += B * (T + S) * d
    ints(B, 1, S)
    rows(B * (T + S), d, 100)
    rows(8 * d, d, 5)
    rows(d, m, 5)
    rows(m, d, 5)
need(total <= 70000, "the sum of B * (T + S) * d is at most 70000")

need(AT == len(DATA), "extra lines at the end")

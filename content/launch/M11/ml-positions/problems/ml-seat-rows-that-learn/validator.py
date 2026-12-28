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
    B, T, d, L = ints(4, 1, 2000)
    need(d <= 64, "d is at most 64")
    total += (B * T + L) * d
    need(total <= 40000, "the sum of (B * T + L) * d is at most 40000")
    for _ in range(B):
        row = ints(T, 0, 1)
        need(row == sorted(row), "padding stands on the left")
        need(sum(row) <= L, "the table has a row for every real token")
    for _ in range(2 * B * T + L):
        got = [float(x) for x in line().split()]
        need(len(got) == d and all(-100 <= x <= 100 for x in got), "d numbers from -100 to 100")

need(AT == len(DATA), "extra lines at the end")

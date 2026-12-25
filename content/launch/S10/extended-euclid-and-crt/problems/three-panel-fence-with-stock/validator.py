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


t = ints(1, 1, 100)[0]
total = 0
for _ in range(t):
    n, a, b, c, X, Y, Z = ints(7, 0)
    need(1 <= n <= 10**15, "n is 1 to 10^15")
    need(1 <= a <= 10**9 and 1 <= b <= 10**9 and 1 <= c <= 10**9, "a, b, c are 1 to 10^9")
    need(X <= 10**9 and Y <= 10**9, "X and Y are at most 10^9")
    need(Z <= 10**5, "Z is at most 10^5")
    total += Z
need(total <= 10**5, "the sum of Z is at most 10^5")

need(AT == len(DATA), "extra lines at the end")

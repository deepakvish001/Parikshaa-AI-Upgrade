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
all_m = all_c = 0
for _ in range(t):
    m, d, S, C, k = ints(5, 1, 40000)
    need(d <= 8 and C <= m and k <= min(C, 20), "d is at most 8, C at most m, k at most C and 20")
    all_m += m
    all_c += S * C
    need(all_m <= 5000 and all_c <= 40000, "the sums of m and of S times C are bounded")
    lam = line().split()
    need(len(lam) == 1 and 0 <= float(lam[0]) <= 1, "lam is one number from 0 to 1")
    for _ in range(m):
        ints(d, -9, 9)
    for _ in range(S):
        need(len(set(ints(C, 0, m - 1))) == C, "the candidates of a shopper are all different")
    for _ in range(S):
        row = line().split()
        need(len(row) == C and all(0 <= float(x) <= 1 for x in row), "C relevances from 0 to 1")

need(AT == len(DATA), "extra lines at the end")

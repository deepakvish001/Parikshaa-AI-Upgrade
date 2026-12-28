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
    S, ropes, n = ints(3, 1, 20000)
    need(S <= 50 and ropes <= 10, "too many caves or ropes")
    total += n
    row = [float(x) for x in line().split()]
    need(len(row) == 2 and 0 < row[0] <= 1 and 0 <= row[1] <= 1, "alpha and gamma")
    for _ in range(n):
        s, a, r, z, c = ints(5, -100, 100)
        need(0 <= s < S and 0 <= a < ropes and -1 <= z < S and c in (0, 1), "a bad log row")
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")

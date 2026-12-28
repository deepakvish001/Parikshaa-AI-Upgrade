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
    R, C, n = ints(3, 1, 30000)
    need(R <= 40 and C <= 20, "R or C out of range")
    total += n
    row = [float(x) for x in line().split()]
    need(len(row) == 3 and 0 < row[0] <= 1 and 0 <= row[1] <= 0.99 and 0 <= row[2] <= 1, "alpha, gamma or eps out of range")
    allowed = [ints(C, 0, 1) for _ in range(R)]
    need(all(sum(x) > 0 for x in allowed), "every situation has an allowed card")
    for _ in range(n):
        s, c, r, z = ints(4, -100, 100)
        need(0 <= s < R and 0 <= c < C and -1 <= z < R, "a log row is out of range")
        need(allowed[s][c] == 1, "the card of a log row is allowed")
need(total <= 30000, "the sum of n is at most 30000")

need(AT == len(DATA), "extra lines at the end")

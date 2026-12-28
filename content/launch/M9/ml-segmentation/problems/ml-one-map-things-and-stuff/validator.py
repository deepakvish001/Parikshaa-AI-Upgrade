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
    H, W, N, S, K, T, keep, area_min = ints(8, 0, 10000)
    need(1 <= H <= 300 and 1 <= W <= 300, "the sides are 1 to 300")
    need(1 <= N <= 60 and 1 <= S <= 200, "N is 1 to 60 and S 1 to 200")
    need(1 <= T < K <= 20 and keep <= 100 and area_min >= 1, "T is under K, keep is a percentage, area_min is at least 1")
    total += N * H * W
    row = line().split()
    need(len(row) == N and all(0 <= float(x) <= 1 for x in row), "N scores from 0 to 1")
    ints(N, 0, T - 1)
    for _ in range(N):
        ones = 0
        for _ in range(H):
            row = line()
            need(len(row) == W and set(row) <= set("01"), "a mask row has W letters 0 or 1")
            ones += row.count("1")
        need(ones > 0, "a mask has a pixel")
    for _ in range(H):
        ints(W, 0, K - 1)
    ints(S, 0, K - 1)
    seen = set()
    for _ in range(H):
        seen.update(ints(W, 0, S))
    need(len(seen - {0}) == S, "every true piece has a pixel")
need(total <= 500000, "the sum of N * H * W is at most 500000")

need(AT == len(DATA), "extra lines at the end")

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
for _ in range(t):
    row = line().split()
    need(len(row) == 7, "seven settings")
    B, D, N, S = [int(v) for v in row[:4]]
    w, eta, q = [float(v) for v in row[4:]]
    need(1 <= B <= 40 and 1 <= D <= 200 and 1 <= N <= 40 and 1 <= S <= 30, "a size")
    need(0 <= w <= 10 and 0 <= eta <= 1 and 0 <= q <= 1, "w, eta or q")
    level = [float(v) for v in line().split()]
    need(len(level) == S and 0.001 <= level[0] and level[-1] <= 0.99 and all(p < r for p, r in zip(level, level[1:])), "S rising levels")
    want = ints(B, 0, 9)
    kinds = set()
    for _ in range(N):
        row = line().split()
        kinds.add(int(row[0]))
        need(len(row) == D + 1 and all(-1 <= float(v) <= 1 for v in row[1:]), "a bank picture")
    need(set(want) <= kinds, "a class asked for is in the bank")
    for _ in range(S * B):
        row = line().split()
        need(len(row) == D and all(-5 <= float(v) <= 5 for v in row), "a row of x or noise")
    total += D * (B * S + N)
need(total <= 60000, "the sum of D (B S + N) is at most 60000")

need(AT == len(DATA), "extra lines at the end")

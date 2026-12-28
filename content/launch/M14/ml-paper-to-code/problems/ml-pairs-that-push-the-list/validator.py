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
    Q, M, rounds, k = [int(v) for v in row[:4]]
    sigma, rate, reg = [float(v) for v in row[4:]]
    need(1 <= Q <= 200 and 1 <= M <= 30 and 1 <= rounds <= 10 and 1 <= k <= 1000, "a size")
    need(0.1 <= sigma <= 3 and 0.01 <= rate <= 1 and 0.01 <= reg <= 10, "sigma, rate or reg")
    n = sum(ints(Q, 1, 1000))
    ints(n, 0, 4)
    row = line().split()
    need(len(row) == n and all(-500 <= float(v) <= 500 for v in row), "n scores from -500 to 500")
    for _ in range(rounds):
        ints(n, 0, M - 1)
    total += n
need(total <= 12000, "the sum of the sizes is at most 12000")

need(AT == len(DATA), "extra lines at the end")

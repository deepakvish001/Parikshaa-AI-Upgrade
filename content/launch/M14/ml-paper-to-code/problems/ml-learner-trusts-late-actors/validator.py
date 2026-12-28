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


def nums(count, lo, hi):
    row = line().split()
    need(len(row) == count, "the row has the right count")
    need(all(lo <= float(x) <= hi for x in row), "a number is out of range")


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 6, "six numbers")
    T, B, K = [int(v) for v in row[:3]]
    gamma, high, low = [float(v) for v in row[3:]]
    need(1 <= T <= 1500 and 1 <= B <= 50 and 2 <= K <= 20, "a size")
    need(0 <= gamma <= 1 and 0 <= low <= high <= 5 and high >= 0.1, "gamma or a cap")
    for _ in range(2 * T):
        nums(B * K, -1000, 1000)
    for _ in range(T):
        ints(B, 0, K - 1)
    for _ in range(T):
        nums(B, -100, 100)
    for _ in range(T):
        ints(B, 0, 1)
    for _ in range(T + 1):
        nums(B, -100, 100)
    total += T * B * K
need(total <= 20000, "the sum of T times B times K is at most 20000")

need(AT == len(DATA), "extra lines at the end")

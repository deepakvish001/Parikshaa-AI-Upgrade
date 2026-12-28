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


def nums(count, lo, hi):
    row = line().split()
    need(len(row) == count and all(lo <= float(x) <= hi for x in row), "a row of numbers in range")
    return [float(x) for x in row]


for _ in range(t):
    head = line().split()
    need(len(head) == 6, "six numbers in the first line of a case")
    n, d, K, L, T = [int(x) for x in head[:5]]
    need(1 <= n <= 1000 and 1 <= min(d, K, L) and max(d, K, L) <= 8 and 1 <= T <= 50, "sizes in range")
    total += L * T * n * d
    nums(K, 0.0001, 100)
    nums(K, 0.01, 100)
    sig = nums(L, 0.1, 20)
    need(0 < float(head[5]) <= sig[-1] ** 2 + 1e-9, "eps is at most the square of the last sigma")
    for _ in range(K + n + L * T * n):
        nums(d, -1000, 1000)
need(total <= 40000, "the sum of L * T * n * d is at most 40000")

need(AT == len(DATA), "extra lines at the end")

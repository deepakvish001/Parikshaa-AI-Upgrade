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
cells = words = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 6, "six numbers")
    N, V, q, top = map(int, row[:4])
    need(1 <= N <= 1000 and 1 <= V <= 2000 and 1 <= q <= 50 and 1 <= top <= 20, "sizes in range")
    need(0 <= float(row[4]) <= 5 and 0 <= float(row[5]) <= 1, "k1 and b in range")
    need(all(len(x.partition(".")[2]) <= 2 for x in row[4:]), "at most 2 decimals")
    cells += N * V
    for i in range(N + q):
        nums = [int(x) for x in line().split()]
        need(len(nums) == nums[0] + 1 and all(0 <= x < V for x in nums[1:]), "words of a line")
        if i < N:
            words += nums[0]
        else:
            need(1 <= nums[0] <= 8, "a query has 1 to 8 words")
need(cells <= 2000000 and words <= 100000, "totals in range")

need(AT == len(DATA), "extra lines at the end")

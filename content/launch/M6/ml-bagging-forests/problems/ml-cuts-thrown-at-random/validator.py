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


def floats(count, lo, hi):
    row = line().split()
    need(len(row) == count and all(lo <= float(v) <= hi for v in row), "numbers in range")
    return row
t = ints(1, 1, 60)[0]
old = new = work = 0
for _ in range(t):
    n, d, b, K, q, depth, least = ints(7, 0, 20000)
    need(n >= 1 and q >= 1 and 1 <= d <= 5 and 1 <= b <= 100 and depth <= 8 and 2 <= least <= 50, "sizes in range")
    need(K == min(2 * n - 1, 2 ** (depth + 1) - 1), "K follows from n and depth")
    old += n
    new += q
    work += n * b * depth
    for _ in range(n):
        floats(d, 0, 10)
    ints(n, -100, 100)
    for _ in range(b * K):
        row = floats(d, 0, 1)
        need(all(len(v) == 9 and v[:2] == "0." and v[-1] in "1379" for v in row), "7 decimals, the last one 1, 3, 7 or 9")
    for _ in range(q):
        floats(d, 0, 10)
need(old <= 20000 and new <= 4000, "the sum of n is at most 20000 and the sum of q at most 4000")
need(work <= 8000000, "the sum of n * B * depth is at most 8000000")

need(AT == len(DATA), "extra lines at the end")

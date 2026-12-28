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
size = 0


def scores(k):
    row = line().split()
    need(len(row) == k and all(-300 <= float(x) <= 300 for x in row), "K scores from -300 to 300")


for _ in range(t):
    B, T, K = ints(3, 1, 100)
    need(B <= 64 and K <= 10, "at most 64 rows and 10 tags")
    size += B * T * K
    lens = ints(B, 1, T)
    for _ in range(K):
        scores(K)
    for n in lens:
        row = ints(T, -1, K - 1)
        need(all((x >= 0) == (i < n) for i, x in enumerate(row)), "a tag on every real place, -1 after it")
    for _ in range(B * T):
        scores(K)
need(size <= 30000, "the sum of B * T * K is at most 30000")

need(AT == len(DATA), "extra lines at the end")

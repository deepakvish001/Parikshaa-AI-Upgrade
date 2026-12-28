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
    n, k, blank = ints(3, -100, 20000)
    need(n >= 1 and 2 <= k <= 50 and blank <= k - 1, "n, k and blank in range")
    total += n * k
    for _ in range(n):
        row = line().split()
        need(len(row) == k and all(-1000 <= float(x) <= 1000 for x in row), "k logits from -1000 to 1000")
    need(all(y == blank or 0 <= y < k for y in ints(n, -100, 49)), "a label is blank or a category")
need(total <= 60000, "the sum of n times k is at most 60000")

need(AT == len(DATA), "extra lines at the end")

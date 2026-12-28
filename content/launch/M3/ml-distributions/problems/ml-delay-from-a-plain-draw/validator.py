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
total, other = 0, 0
for _ in range(t):
    head = line().split()
    need(len(head) == 3, "n, k and mean")
    n, k, mean = int(head[0]), int(head[1]), float(head[2])
    need(1 <= n <= 40000 and 1 <= k <= 40000 and 0.5 <= mean <= 1000, "n, k or mean out of range")
    total += n
    other += k
    row = line().split()
    need(len(row) == n and all(0 <= float(x) <= 0.999999 for x in row), "n draws from 0 to 0.999999")
    row = line().split()
    need(len(row) == k and all(-10000 <= float(x) <= 10000 for x in row), "k marks from -10000 to 10000")
need(total <= 40000 and other <= 40000, "the sums of n and k are at most 40000")

need(AT == len(DATA), "extra lines at the end")

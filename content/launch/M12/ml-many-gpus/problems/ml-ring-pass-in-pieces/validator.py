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
    k, n, s = ints(3, 0, 20000)
    need(1 <= k <= 100 and n >= 1 and s <= 2 * (k - 1), "k, n or s out of range")
    total += k * n
    need(sum(ints(k, 0, 20000)) == n, "the sizes add up to n")
    for _ in range(k):
        r = line().split()
        need(len(r) == n and all(-1000 <= float(v) <= 1000 for v in r), "n numbers from -1000 to 1000")
need(total <= 60000, "the sum of k x n is at most 60000")

need(AT == len(DATA), "extra lines at the end")

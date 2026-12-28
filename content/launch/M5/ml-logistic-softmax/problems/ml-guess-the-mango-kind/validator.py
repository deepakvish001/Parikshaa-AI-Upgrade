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


t = ints(1, 1, 8)[0]
total = 0
for _ in range(t):
    n, d, K, m = ints(4, 1, 8000)
    need(6 <= n and 2 <= d <= 7 and 2 <= K <= 6 and m <= 800, "sizes inside their limits")
    total += n * d
    for _ in range(n):
        row = line().split(" ")
        need(len(row) == d + 1 and all(0 <= float(v) <= 100000 for v in row[:d]) and row[d].isdigit() and 1 <= int(row[d]) <= K, "d measurements and a kind")
    for _ in range(m):
        row = line().split(" ")
        need(len(row) == d and all(0 <= float(v) <= 100000 for v in row), "d measurements")
need(total <= 60000, "the sum of n * d is at most 60000")

need(AT == len(DATA), "extra lines at the end")

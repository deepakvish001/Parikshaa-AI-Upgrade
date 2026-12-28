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
total = weighed = 0
for _ in range(t):
    K, B, R, n = ints(4, 1, 10000)
    need(K <= 20 and n <= 50, "K or n is too large")
    total += K * B * n
    weighed += R * n
    need(total <= 100000 and weighed <= 50000, "the sums are too large")
    for _ in range(K * B + R):
        row = line().split()
        need(len(row) == n and all(0 <= float(v) <= 1000 for v in row), "n numbers from 0 to 1000")

need(AT == len(DATA), "extra lines at the end")

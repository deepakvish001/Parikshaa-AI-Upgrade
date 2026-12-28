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
    head = line().split()
    need(len(head) == 6, "six numbers start a case")
    n, d, h, k, m = (int(v) for v in head[:5])
    need(0 <= float(head[5]) <= 1, "lam is from 0 to 1")
    need(1 <= n <= 5000 and min(d, h, k) >= 1 and max(d, h, k) <= 100 and 1 <= m <= n, "a size is out of range")
    need(sum(ints(m, 1, n)) == n, "the sizes add up to n")
    total += n * d + d * h + h * k
    for rows, cols in ((n, d), (d, h), (1, h), (h, k), (1, k)):
        for _ in range(rows):
            row = [float(v) for v in line().split()]
            need(len(row) == cols, "a row has the wrong length")
            need(all(abs(v) <= 100 for v in row), "a number is out of range")
    ints(n, -1, k - 1)
need(total <= 60000, "too many numbers in all")

need(AT == len(DATA), "extra lines at the end")

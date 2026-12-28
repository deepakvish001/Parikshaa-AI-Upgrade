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
total = plates = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 6 and all(v.isdigit() for v in head[:5]), "n d m group epochs rate")
    n, d, m, group, epochs = [int(v) for v in head[:5]]
    rate = float(head[5])
    need(1 <= m <= n <= 10000 and 1 <= d <= 5 and 1 <= group <= 100 and epochs >= 1, "a size is out of range")
    need(0.001 <= rate <= 0.25 and rate * d <= 0.25 + 1e-12, "rate out of range")
    total += n
    plates += m * epochs
    row = line().split()
    need(len(row) == d and all(-9 <= float(v) <= 9 for v in row), "d starting weights")
    need(sum(ints(m, 1, n)) == n, "the plates hold n rows")
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == d + 1 and all(-2 <= v <= 2 for v in row[:-1]) and -9 <= row[-1] <= 9, "a row and its y")
need(total <= 10000 and plates <= 20000, "the sums are too large")

need(AT == len(DATA), "extra lines at the end")

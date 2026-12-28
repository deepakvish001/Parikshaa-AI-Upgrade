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
    T, D, K = ints(3, 1, 1200)
    total += T
    need(total <= 2500 and K <= min(T, 100) and D <= 200, "the limits of T, D and K")
    row = line().split()
    need(len(row) == T + 1 and all(len(v.partition(".")[2]) <= 8 for v in row), "T + 1 shares")
    row = [float(v) for v in row]
    need(0.000001 <= row[-1] and row[0] <= 0.9999 and all(a > b for a, b in zip(row, row[1:])), "falling shares")
    row = line().split()
    need(len(row) == D and all(0 <= float(v) <= 100 for v in row), "D variances from 0 to 100")

need(AT == len(DATA), "extra lines at the end")

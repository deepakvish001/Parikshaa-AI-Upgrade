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
    need(len(head) == 5, "five numbers start a case")
    n, d, C, steps = map(int, head[:4])
    lr = float(head[4])
    need(1 <= n <= 5000 and 1 <= d <= 8 and 2 <= C <= 10 and 1 <= steps <= 100, "a size is out of range")
    need(0.0001 <= lr <= 2, "lr out of range")
    total += n
    for _ in range(n):
        row = line().split()
        need(len(row) == d + 1 and row[-1].isdigit() and int(row[-1]) < C, "d numbers and a kind")
        x = [float(v) for v in row[:-1]]
        need(all(abs(v) <= 3 for v in x), "a feature is at most 3")
        need(lr * sum(v * v for v in x) <= 2 + 1e-9, "lr is too large for a row")
    for _ in range(d):
        w = [float(v) for v in line().split()]
        need(len(w) == C and all(abs(v) <= 1000 for v in w), "C weights up to 1000")
need(total <= 5000, "the sum of n is at most 5000")

need(AT == len(DATA), "extra lines at the end")

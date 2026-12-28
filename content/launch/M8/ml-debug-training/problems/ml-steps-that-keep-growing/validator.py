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
total = steps = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 5, "five numbers start a case")
    n, d, size, epochs = map(int, head[:4])
    lr = float(head[4])
    need(1 <= n <= 5000 and 1 <= d <= 8 and 1 <= size <= 5000 and 1 <= epochs <= 50, "a size is out of range")
    need(0.0001 <= lr <= 1, "lr out of range")
    total += n
    steps += epochs * ((n + size - 1) // size)
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == d and all(abs(v) <= 3 for v in row), "d features up to 3")
        need(lr * (1 + sum(v * v for v in row)) <= 1 + 1e-9, "lr is too large for a row")
    y = [float(v) for v in line().split()]
    need(len(y) == n and all(abs(v) <= 100 for v in y), "n prices up to 100")
    w = [float(v) for v in line().split()]
    need(len(w) == d + 1 and all(abs(v) <= 20 for v in w), "d weights and a bias up to 20")
need(total <= 5000 and steps <= 20000, "too much work")

need(AT == len(DATA), "extra lines at the end")

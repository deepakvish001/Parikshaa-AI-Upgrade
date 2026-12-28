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
total = draws = 0
for _ in range(t):
    n, d, size, steps, seed = ints(5, 0, 2 ** 31 - 1)
    need(1 <= n <= 2000 and 1 <= d <= 10 and 1 <= size <= 200 and 1 <= steps <= 500, "a size is out of range")
    nums = [float(v) for v in line().split()]
    need(len(nums) == 3, "lr, rate and b")
    lr, rate, b = nums
    need(0.0001 <= lr <= 4 and 0 <= rate <= 0.8 and abs(b) <= 5, "lr, rate or b out of range")
    w = [float(v) for v in line().split()]
    need(len(w) == d and all(abs(v) <= 5 for v in w), "d starting weights")
    for _ in range(n):
        row = line().split()
        need(len(row) == d + 1 and row[-1] in ("0", "1"), "d features and a label")
        x = [float(v) for v in row[:-1]]
        need(all(abs(v) <= 3 for v in x), "a feature is at most 3")
        need(lr * (1 + sum(v * v for v in x)) <= 4 * (1 - rate) ** 2 + 1e-9, "lr is too large for a row")
    total += n
    draws += steps * (size + d)
need(total <= 4000, "the sum of n is at most 4000")
need(draws <= 200000, "at most 200000 draws")

need(AT == len(DATA), "extra lines at the end")

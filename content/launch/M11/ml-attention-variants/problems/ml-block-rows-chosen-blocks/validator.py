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
    n, d, m, b, g, p = ints(6, 0, 7000)
    need(1 <= n and 1 <= d <= 4 and 1 <= m <= 4 and 1 <= b <= n and g <= 8 and p <= 1000, "sizes within the limits")
    total += n
    for cols in (d, d, m):
        for _ in range(n):
            row = line().split()
            need(len(row) == cols and all(-100 <= float(x) <= 100 for x in row), "a row of numbers from -100 to 100")
    blocks = (n + b - 1) // b
    seen = [{j for j in [i - 1, i, i + 1] + list(range(g)) if 0 <= j < blocks} for i in range(blocks)]
    for _ in range(p):
        i, j = ints(2, 0, blocks - 1)
        seen[i].add(j)
    size = [min(n, (i + 1) * b) - i * b for i in range(blocks)]
    need(sum(size[i] * size[j] for i in range(blocks) for j in seen[i]) <= 25000000, "at most 25000000 heard pairs")
need(total <= 7000, "the sum of n is at most 7000")

need(AT == len(DATA), "extra lines at the end")

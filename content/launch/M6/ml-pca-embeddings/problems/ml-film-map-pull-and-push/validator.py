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


t = ints(1, 1, 30)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 3, "n d perplexity")
    n, d, perplexity = int(head[0]), int(head[1]), float(head[2])
    need(3 <= n <= 300 and 1 <= d <= 10, "sizes in range")
    need(1.2 - 1e-9 <= perplexity <= n - 1.2 + 1e-9, "perplexity from 1.2 to n - 1.2")
    total += n
    rows = []
    for k in range(2 * n):
        row = [float(x) for x in line().split()]
        need(len(row) == (d if k < n else 2) and all(-1000 <= x <= 1000 for x in row), "values from -1000 to 1000")
        if k < n:
            rows.append([round(1000 * x) for x in row])
    for i in range(n):
        a = rows[i]
        dist = [sum((x - y) ** 2 for x, y in zip(a, b)) for j, b in enumerate(rows) if j != i]
        need(dist.count(min(dist)) < perplexity - 0.1, "too many films tied as the nearest")
need(total <= 300, "the sum of n is at most 300")

need(AT == len(DATA), "extra lines at the end")

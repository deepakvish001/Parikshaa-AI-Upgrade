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
size, work = 0, 0
for _ in range(t):
    head = line().split(" ")
    need(len(head) == 6 and all(v.isdigit() for v in head[:5]), "n, d, K, m, steps and rate")
    n, d, K, m, steps = map(int, head[:5])
    need(1 <= n <= 5000 and 1 <= m <= 5000 and 1 <= d <= 20 and 2 <= K <= 50 and 1 <= steps <= 200, "sizes inside their limits")
    need(0.01 <= float(head[5]) <= 1, "rate from 0.01 to 1")
    size += (n + m) * d
    work += n * K * steps
    for _ in range(n):
        row = line().split(" ")
        need(len(row) == d + 1 and all(-10 <= float(v) <= 10 for v in row[:d]) and row[d].isdigit() and 1 <= int(row[d]) <= K, "d clues and a kind")
    for _ in range(m):
        row = line().split(" ")
        need(len(row) == d and all(-10 <= float(v) <= 10 for v in row), "d clues")
need(size <= 60000 and work <= 12000000, "the sums over all cases are inside their limits")

need(AT == len(DATA), "extra lines at the end")

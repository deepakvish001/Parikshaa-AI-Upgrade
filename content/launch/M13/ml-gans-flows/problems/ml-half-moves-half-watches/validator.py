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


def floats(k):
    row = [float(v) for v in line().split()]
    need(len(row) == k and all(abs(v) <= 100 for v in row), "a row of the right length, numbers from -100 to 100")


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 5, "n m d L cap")
    n, m, d, L = map(int, head[:4])
    need(1 <= n <= 3000 and 1 <= m <= 3000 and 1 <= d <= 20 and 1 <= L <= 12, "sizes in range")
    need(0 < float(head[4]) <= 2, "cap from 0 to 2")
    total += (n + m) * d
    for _ in range(L * (2 * d + 2) + n + m):
        floats(d)
need(total <= 60000, "the sum of (n + m) * d is at most 60000")

need(AT == len(DATA), "extra lines at the end")

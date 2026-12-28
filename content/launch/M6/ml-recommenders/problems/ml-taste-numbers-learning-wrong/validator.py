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
steps = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 7, "seven numbers")
    a, b, k, n, rounds = map(int, row[:5])
    need(1 <= a <= 300 and 1 <= b <= 300 and 1 <= k <= 8 and 1 <= n <= 5000 and 1 <= rounds <= 50, "sizes in range")
    need(0 < float(row[5]) <= 0.1 and 0 <= float(row[6]) <= 0.5, "rate and shrink in range")
    steps += n * rounds
    for _ in range(n):
        u, i, r = ints(3, 0, 300)
        need(u < a and i < b and 1 <= r <= 5, "a card in range")
    for _ in range(a + b):
        v = line().split()
        need(len(v) == k and all(-1 <= float(x) <= 1.5 for x in v), "k start numbers")
need(steps <= 20000, "at most 20000 card steps")

need(AT == len(DATA), "extra lines at the end")

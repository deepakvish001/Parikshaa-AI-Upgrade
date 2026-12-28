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
    f, n, base = ints(3, 1, 5000)
    need(n <= 60 and base <= 1000, "n and base in range")
    total += f * n
    usual = None
    for _ in range(f + 1):
        row = [float(x) for x in line().split()]
        need(len(row) == n and all(0 <= x <= 5 for x in row), "n multipliers from 0 to 5")
        if usual is None:
            usual = row
        top = float(base)
        for a, b in zip(usual, row):
            top *= max(a, b)
        need(top <= 1000000.001, "the rents stay under 1000000")
need(total <= 40000, "the sum of f times n is at most 40000")

need(AT == len(DATA), "extra lines at the end")

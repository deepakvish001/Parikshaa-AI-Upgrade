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
    B, T, D = ints(3, 1, 100)
    need(D <= 5, "D is at most 5")
    total += B * T * T
    ints(B, 1, T)
    for _ in range(B):
        for width in [T] * T + [D] * T:
            row = line().split()
            need(len(row) == width and all(-1000 <= float(x) <= 1000 for x in row), "a row of numbers from -1000 to 1000")
need(total <= 60000, "the sum of B * T * T is at most 60000")

need(AT == len(DATA), "extra lines at the end")

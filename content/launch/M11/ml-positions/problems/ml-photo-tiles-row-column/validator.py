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
total = 0
for _ in range(t):
    H, P, d, m, base = ints(5, 1, 100000)
    need(H <= 4 and P <= 600 and 4 <= d <= 16 and d % 4 == 0 and m <= 4 and base >= 2, "sizes in range")
    T = 0
    for _ in range(P):
        R, C = ints(2, 1, 1000)
        T += 1 + R * C
    need(T <= 1300, "T is at most 1300")
    total += H * T
    for _ in range(H * T):
        row = line().split()
        need(len(row) == 2 * d + m and all(-100 <= float(x) <= 100 for x in row), "2d + m numbers from -100 to 100")
need(total <= 2600, "the sum of H T is at most 2600")

need(AT == len(DATA), "extra lines at the end")

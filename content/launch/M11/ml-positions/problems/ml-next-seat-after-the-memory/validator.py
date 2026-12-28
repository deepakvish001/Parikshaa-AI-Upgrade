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
    H, T, d, m, base, c = ints(6, 1, 100000)
    need(H <= 4 and T <= 1500 and 2 <= d <= 16 and d % 2 == 0 and m <= 8 and base >= 2 and c <= T, "sizes in range")
    total += H * T
    need(sum(ints(c, 1, T)) == T, "the chunks add up to T")
    for _ in range(H * T):
        row = line().split()
        need(len(row) == 2 * d + m and all(-100 <= float(x) <= 100 for x in row), "2d + m numbers from -100 to 100")
need(total <= 3000, "the sum of H T is at most 3000")

need(AT == len(DATA), "extra lines at the end")

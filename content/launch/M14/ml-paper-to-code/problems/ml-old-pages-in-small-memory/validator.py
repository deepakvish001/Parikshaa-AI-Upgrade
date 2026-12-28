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


def nums(count):
    row = line().split()
    need(len(row) == count and all(-5 <= float(x) <= 5 for x in row), "the right count of numbers from -5 to 5")


t = ints(1, 1, 40)[0]
total = work = 0
for _ in range(t):
    H, n, d, m, L = ints(5, 1, 4000)
    need(H <= 8 and d <= 32 and m <= 32, "H, d or m")
    nums(H)
    for _ in range(H * n):
        nums(2 * d + m)
    total += H * n * (2 * d + m)
    work += H * n * min(n, L)
need(total <= 80000, "the sum of the entries is at most 80000")
need(work <= 2000000, "the sum of H n min(n, L) is at most 2000000")

need(AT == len(DATA), "extra lines at the end")

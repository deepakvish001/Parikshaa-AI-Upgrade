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


def floats(count, lo, hi):
    row = line().split()
    need(len(row) == count and all(lo <= float(x) <= hi for x in row), "wrong count or a number out of range")


t = ints(1, 1, 60)[0]
pixels = codes = 0
for _ in range(t):
    N, P, keep, d = ints(4, 1, 20000)
    need(2 <= P <= 64 and keep <= N and d <= 16, "sizes out of range")
    pixels += N * P
    codes += keep * d
    need(pixels <= 80000 and codes <= 40000, "too many numbers in all")
    floats(N, 0, 1)
    ints(N * P, 0, 255)
    floats(keep * d, -10, 10)
    floats(d, -10, 10)
    floats(d * P, -10, 10)

need(AT == len(DATA), "extra lines at the end")

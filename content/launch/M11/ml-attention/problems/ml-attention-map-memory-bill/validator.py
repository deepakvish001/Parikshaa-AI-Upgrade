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
for _ in range(t):
    row = line().split()
    need(len(row) == 6 and all(x.isdigit() for x in row[:5]), "five whole numbers and a type")
    b, h, l, n, d = [int(x) for x in row[:5]]
    need(1 <= b <= 1024 and 1 <= h <= 128 and 1 <= l <= 128, "batch, heads or layers out of range")
    need(1 <= n <= 1000000 and 1 <= d <= 65536 and d % h == 0, "n or d out of range")
    need(row[5] in ("float16", "float32", "float64"), "an unknown type")

need(AT == len(DATA), "extra lines at the end")

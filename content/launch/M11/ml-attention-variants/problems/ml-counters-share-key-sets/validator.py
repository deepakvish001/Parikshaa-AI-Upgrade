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
    n, d, H, G, s = ints(5, 1, 500)
    need(d <= 12 and G <= H <= 16 and H % G == 0 and s <= 8, "a shape is out of range")
    total += n
    for rows, cols in ((n, d), (d, H * s), (d, G * s), (d, G * s)):
        for _ in range(rows):
            row = line().split()
            need(len(row) == cols and all(-20 <= float(x) <= 20 for x in row), "a row of numbers from -20 to 20")
need(total <= 500, "the sum of n is at most 500")

need(AT == len(DATA), "extra lines at the end")

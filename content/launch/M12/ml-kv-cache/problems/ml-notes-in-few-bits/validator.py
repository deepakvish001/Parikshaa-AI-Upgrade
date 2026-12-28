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
    n, d, m, b = ints(4, 1, 2000)
    need(d <= 16 and m <= 16 and b <= 8, "sizes")
    total += n
    for which, width in enumerate((d, d, m)):
        for _ in range(n):
            row = line().split()
            need(len(row) == width and all(-100 <= float(x) <= 100 for x in row), "a row of values from -100 to 100")
            if which:
                whole = [round(float(x) * 100) for x in row]
                lo, span, top = min(whole), max(whole) - min(whole), 2 ** b - 1
                need(span == 0 or all((2 * (x - lo) * top) % span or (2 * (x - lo) * top // span) % 2 == 0 for x in whole), "no number halfway between two levels")
need(total <= 2000, "the sum of n is at most 2000")

need(AT == len(DATA), "extra lines at the end")

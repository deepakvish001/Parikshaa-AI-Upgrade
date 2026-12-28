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
    n, d = ints(2, 1, 400)
    need(n >= 2 and d <= 8, "2 or more variants, at most 8 parts")
    total += n
    for _ in range(n):
        row = [float(x) for x in line().split()]
        need(len(row) == 4 + d, "4 + d numbers for a variant")
        need(0 <= row[0] <= 100 and 0 <= row[1] <= 10 and 0.1 <= row[2] <= 10, "m, u or t out of range")
        need(1 <= row[3] <= 5000 and row[3] == int(row[3]), "price is a whole number from 1 to 5000")
        need(all(-10 <= x <= 10 for x in row[4:]), "A from -10 to 10")
need(total <= 600, "the sum of n is at most 600")

need(AT == len(DATA), "extra lines at the end")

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
    n, d, seed = ints(3, 0, 1000000000)
    need(1 <= n <= 5000 and 1 <= d <= 10, "n is 1 to 5000, d is 1 to 10")
    total += n * d
    for _ in range(n):
        row = line().split()
        need(len(row) == d + 1, "a name and d marks")
        need(row[0].isascii() and row[0].isalpha() and len(row[0]) <= 8, "a name has 1 to 8 letters")
        need(all(x.isdigit() and int(x) <= 100 for x in row[1:]), "a mark is 0 to 100")
need(total <= 30000, "the sum of n times d is at most 30000")

need(AT == len(DATA), "extra lines at the end")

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
    row = line().split()
    need(len(row) == 3 and 1 <= int(row[0]) <= 20, "k, wall and limit")
    need(all(0.01 <= float(x) <= 1000000 for x in row[1:]), "wall and limit")
    for _ in range(int(row[0])):
        r, c = ints(2, 0, 20000)
        need(r >= 1 and c <= 1000, "rows and cols")
        size = r * c if c else r
        total += size
        nums = line().split()
        need(len(nums) == size and all(-10000 <= float(x) <= 10000 for x in nums), "the numbers of an array")
need(total <= 20000, "at most 20000 numbers in all")

need(AT == len(DATA), "extra lines at the end")

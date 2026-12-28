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
    need(len(row) == 3 and row[0].isdigit() and 1 <= int(row[0]) <= 1000, "m, a and b, with m from 1 to 1000")
    total += int(row[0])
    a, b = float(row[1]), float(row[2])
    need(-1000 <= a < b <= 1000, "a is less than b, both from -1000 to 1000")
    x = line().split()
    need(len(x) == int(row[0]) and all(-2000 <= float(v) <= 2000 for v in x), "m minutes from -2000 to 2000")
    need(all(len(v.partition(".")[2]) <= 3 for v in row[1:] + x), "at most 3 decimals")
need(total <= 20000, "the sum of m is at most 20000")

need(AT == len(DATA), "extra lines at the end")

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
    need(len(row) == 4, "four values")
    d, lo, hi, s = int(row[0]), float(row[1]), float(row[2]), int(row[3])
    need(d >= 1 and 0.1 <= lo <= hi <= 100 and 2 <= s <= 10 ** 9, "a value is out of range")
    total += d
    h = [float(x) for x in line().split()]
    e = [float(x) for x in line().split()]
    need(len(h) == d and all(lo <= x <= hi for x in h), "d stiffnesses from flat to steep")
    need(len(e) == d and all(-100 <= x <= 100 for x in e) and any(e), "d misses, not all 0")
need(total <= 40000, "the sum of d is at most 40000")

need(AT == len(DATA), "extra lines at the end")

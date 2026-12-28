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
total = [0, 0]
for _ in range(t):
    sizes = ints(2, 1, 25000)
    for i, size in enumerate(sizes):
        total[i] += size
        row = line().split()
        need(len(row) == size and all(-1000 <= float(v) <= 1000 and len(v.partition(".")[2]) <= 3 for v in row), "positions from -1000 to 1000 with at most 3 decimals")
        need(sum(ints(size, 0, 1000)) > 0, "each side has some weight")
need(max(total) <= 25000, "the sums of n and m are at most 25000")

need(AT == len(DATA), "extra lines at the end")

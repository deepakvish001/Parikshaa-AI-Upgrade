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


t = ints(1, 1, 10)[0]
for _ in range(t):
    seed, kind, k, per, q = ints(5, 0, 1000000)
    need(kind <= 3 and 2 <= k <= 8 and 1 <= per <= 5 and 1 <= q <= 120, "sizes out of range")
    for i in range(k * per + q):
        row = line().split()
        if i < k * per:
            need(row[0].isdigit() and int(row[0]) < k, "a tune is from 0 to k - 1")
            row = row[1:]
        need(4 <= len(row) <= 140, "a recording has 4 to 140 values")
        need(all(len(x.split(".")[-1]) == 2 and -10 <= float(x) <= 40 for x in row), "loudness with 2 decimals")

need(AT == len(DATA), "extra lines at the end")

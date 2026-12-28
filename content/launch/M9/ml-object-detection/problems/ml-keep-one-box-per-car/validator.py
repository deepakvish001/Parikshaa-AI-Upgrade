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
    need(len(row) == 5 and row[1] in ("hard", "soft"), "n mode iou_line sigma cut")
    n = int(row[0])
    need(0 <= n <= 4000, "n from 0 to 4000")
    need(0.05 <= float(row[2]) <= 0.95 and 0.05 <= float(row[3]) <= 2 and 0.001 <= float(row[4]) <= 0.9, "a setting is out of range")
    total += n
    for _ in range(n):
        r = line().split()
        need(len(r) == 6, "six values a box")
        a, b, c, d = (int(v) for v in r[:4])
        need(0 <= a <= c <= 2000 and 0 <= b <= d <= 2000, "corners in order")
        need(0 < float(r[4]) <= 1 and 0 <= int(r[5]) <= 20, "score or label out of range")
need(total <= 4000, "the sum of n is at most 4000")

need(AT == len(DATA), "extra lines at the end")

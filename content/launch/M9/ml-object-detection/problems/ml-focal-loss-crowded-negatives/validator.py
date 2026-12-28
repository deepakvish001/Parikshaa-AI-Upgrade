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
    need(len(row) == 5, "A C alpha gamma easy")
    a, c = int(row[0]), int(row[1])
    need(1 <= a and 1 <= c <= 80, "A or C out of range")
    need(0 < float(row[2]) < 1 and 0 <= float(row[3]) <= 5 and 0 < float(row[4]) < 1, "a setting is out of range")
    total += a * c
    need(total <= 60000, "the sum of A * C is at most 60000")
    for _ in range(a):
        r = line().split()
        need(len(r) == c and all(-1000 <= float(v) <= 1000 for v in r), "C logits")
    for _ in range(a):
        ints(c, -1, 1)

need(AT == len(DATA), "extra lines at the end")

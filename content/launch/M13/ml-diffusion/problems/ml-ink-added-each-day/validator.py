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
    need(len(row) == 4, "four values a case")
    T, a, b, cut = int(row[0]), float(row[1]), float(row[2]), float(row[3])
    need(1 <= T <= 20000 and 0 <= a <= b <= 0.999 and 0 < cut < 1, "values inside their limits")
    total += T
    share = 1.0
    for d in range(T):
        share *= 1 - (a if T == 1 else a + (b - a) * d / (T - 1))
        need(abs(share - cut) > 1e-9, "no share may sit on the line")
need(total <= 20000, "the sum of T is at most 20000")

need(AT == len(DATA), "extra lines at the end")

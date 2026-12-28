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
    need(len(row) == 5, "five numbers")
    q, base, floor, warm, last = int(row[0]), float(row[1]), float(row[2]), int(row[3]), int(row[4])
    need(q >= 1 and 0.001 <= base <= 10 and 0 <= floor <= base, "q, base and floor")
    need(0 <= warm < last <= 10 ** 9, "warm before last")
    total += q
    ints(q, 0, 2 * 10 ** 9)
need(total <= 40000, "the sum of q is at most 40000")

need(AT == len(DATA), "extra lines at the end")

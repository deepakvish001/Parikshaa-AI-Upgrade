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
for _ in range(t):
    row = line().split()
    need(len(row) == 4, "four numbers in a case")
    p, q, s, delta = (float(v) for v in row)
    need(0.001 <= p < q <= 0.999, "p below q, both from 0.001 to 0.999")
    need(0.001 <= s <= 0.999, "s from 0.001 to 0.999")
    need(1e-9 <= delta < 0.5, "delta from 0.000000001 to below 0.5")

need(AT == len(DATA), "extra lines at the end")

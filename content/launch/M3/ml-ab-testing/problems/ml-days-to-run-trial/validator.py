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


t = ints(1, 1, 1000)[0]
for _ in range(t):
    row = line().split()
    need(len(row) == 6 and row[5].isdigit(), "six numbers, the last one whole")
    p, lift, w, alpha, power = map(float, row[:5])
    need(0.001 <= p <= 0.95 and 0.01 <= abs(lift) <= 1, "p or lift out of range")
    need(0.0005 <= p * (1 + lift) <= 0.99, "the new rate is out of range")
    need(0.01 <= w <= 0.99 and 0.001 <= alpha <= 0.2 and 0.5 <= power <= 0.99, "w, alpha or power out of range")
    need(1 <= int(row[5]) <= 10000000, "visitors out of range")

need(AT == len(DATA), "extra lines at the end")

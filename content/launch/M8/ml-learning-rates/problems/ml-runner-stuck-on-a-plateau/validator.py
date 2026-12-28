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
    need(len(row) == 7, "seven numbers")
    n, patience, rest = int(row[0]), int(row[3]), int(row[5])
    rate, factor, gain, smallest = float(row[1]), float(row[2]), float(row[4]), float(row[6])
    need(n >= 1 and 0 <= patience <= 1000 and 0 <= rest <= 1000, "n, patience, rest")
    need(0.001 <= rate <= 10 and 0.1 <= factor <= 0.99 and 0 <= gain <= 0.5, "rate, factor, gain")
    need(0.000001 <= smallest <= rate, "smallest is at most the rate")
    total += n
    losses = line().split()
    need(len(losses) == n, "n losses")
    best = None
    for word in losses:
        if word == "nan":
            continue
        v = float(word)
        need(0 < v <= 1000, "a loss is above 0 and at most 1000")
        if best is None:
            best = v
            continue
        need(gain == 0 or abs(v - best * (1 - gain)) > 0.0000001, "no loss sits on the target")
        if v < best * (1 - gain):
            best = v
need(total <= 30000, "the sum of n is at most 30000")

need(AT == len(DATA), "extra lines at the end")

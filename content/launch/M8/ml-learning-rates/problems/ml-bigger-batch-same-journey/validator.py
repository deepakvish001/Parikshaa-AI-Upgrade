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
    need(len(row) == 6, "six words")
    samples, epochs = int(row[0]), int(row[1])
    need(1 <= samples <= 10 ** 18 and 1 <= epochs <= 1000, "samples and epochs")
    need(0.0001 <= float(row[2]) <= 10 and row[3] in ("linear", "root") and row[4] in ("0", "1"), "rate, rule and keep")
    need("." in row[5] and 0 <= float(row[5]) <= epochs and float(row[5]) * 2 == int(float(row[5]) * 2), "warm is a multiple of 0.5")
    b1, j1, b2, j2 = ints(4, 1, 10 ** 6)
    need(b1 <= samples and b2 <= samples and j1 <= 64 and j2 <= 64, "batch and join")
    drops = [int(x) for x in line().split()]
    need(len(drops) >= 1 and 0 <= drops[0] <= 20 and len(drops) == drops[0] + 1, "k drops")
    need(all(1 <= d <= epochs for d in drops[1:]) and all(a < b for a, b in zip(drops[1:], drops[2:])), "drops rise")

need(AT == len(DATA), "extra lines at the end")

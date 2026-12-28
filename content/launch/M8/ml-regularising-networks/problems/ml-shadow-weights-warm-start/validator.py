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
total = steps = cells = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "n k laps decay")
    n, k, laps, decay = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(n >= 1 and k >= 1 and laps >= 1 and 0 <= decay <= 0.9999, "sizes and decay")
    total += n * k
    steps += n * laps
    cells += n * laps * k
    need(total <= 20000 and steps <= 3000000 and cells <= 6000000, "the sums over all cases")
    for _ in range(n):
        row = line().split()
        need(len(row) == k and all(-100 <= float(v) <= 100 for v in row), "k weights")

need(AT == len(DATA), "extra lines at the end")

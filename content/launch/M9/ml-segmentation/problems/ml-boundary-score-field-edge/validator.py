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
    H, W, Q = ints(3, 1, 1000)
    need(Q <= 200, "at most 200 tolerances")
    total += H * W
    row = line().split()
    need(len(row) == Q, "Q tolerances")
    for x in row:
        need(0 <= float(x) <= 2000 and len(x.partition(".")[2]) <= 1, "a tolerance is 0 to 2000 with at most 1 decimal")
    for _ in range(2 * H):
        row = line()
        need(len(row) == W and set(row) <= set("01"), "a mask row has W letters 0 or 1")
need(total <= 250000, "the sum of H * W is at most 250000")

need(AT == len(DATA), "extra lines at the end")

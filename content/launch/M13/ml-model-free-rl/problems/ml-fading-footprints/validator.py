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
spots = total = 0
for _ in range(t):
    S, n = ints(2, 1, 100000)
    spots += S
    total += n
    row = [float(x) for x in line().split()]
    need(len(row) == 3 and 0 < row[0] <= 0.5 and 0 <= row[1] <= 1 and 0 <= row[2] <= 1, "alpha, gamma, lam")
    now = -1
    for _ in range(n):
        s, r, z = ints(3, -10, 99999)
        need(0 <= s < S and r <= 10 and -1 <= z < S, "a bad move")
        need(now in (-1, s), "a hunt goes on from where the child is")
        now = z
need(spots <= 100000 and total <= 100000, "too many spots or moves")

need(AT == len(DATA), "extra lines at the end")

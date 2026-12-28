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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    a = line().split()
    need(len(a) == 8, "eight settings")
    R, T = int(a[0]), int(a[1])
    lo, hi, lr, b1, b2, eps = [float(x) for x in a[2:]]
    need(1 <= R <= 10000 and 1 <= T <= 2000, "R and steps")
    need(-10 <= lo < hi <= 10 and 0 < lr <= 1 and 0 <= b1 < 1 and 0 <= b2 < 1 and 1e-8 <= eps <= 0.1, "the settings are in range")
    total += R * T
    for _ in range(R):
        b = line().split()
        need(len(b) == 5, "five numbers a run")
        need(0 <= float(b[0]) <= 100 and 0 <= float(b[1]) <= 100, "loud and quiet from 0 to 100")
        need(1 <= int(b[2]) <= 1000 and 0 <= int(b[3]) < int(b[2]), "phase below period")
        need(lo <= float(b[4]) <= hi, "start is in the range")
need(total <= 20000000, "at most 20000000 steps in all")

need(AT == len(DATA), "extra lines at the end")

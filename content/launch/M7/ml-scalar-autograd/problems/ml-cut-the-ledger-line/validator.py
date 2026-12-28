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


t = ints(1, 1, 50)[0]
total = 0
for _ in range(t):
    n = ints(1, 1, 5000)[0]
    total += n
    p = [float(v) for v in line().split()]
    need(len(p) == 3 and abs(p[0]) <= 20 and abs(p[1]) <= 3 and abs(p[2]) <= 3, "a, w and b")
    xs = line().split()
    need(len(xs) == n and all(-3 <= float(v) <= 3 for v in xs), "n numbers x")
    ms = line().split()
    need(len(ms) == n and all(0 <= float(v) <= 20 for v in ms), "n numbers m")
need(total <= 5000, "the sum of n is at most 5000")

need(AT == len(DATA), "extra lines at the end")

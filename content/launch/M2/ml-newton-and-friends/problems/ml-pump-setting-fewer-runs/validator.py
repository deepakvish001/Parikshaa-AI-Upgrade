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
    head = line().split()
    need(len(head) == 5, "five numbers")
    m, limit = int(head[0]), int(head[4])
    x0, x1, tol = map(float, head[1:4])
    need(1 <= m <= 5 and 2 <= limit <= 40, "m and limit in range")
    need(-20 <= x0 <= 20 and -20 <= x1 <= 20 and x0 != x1, "two different settings from -20 to 20")
    need(0.000001 <= tol <= 1, "tol in range")
    c = [float(v) for v in line().split()]
    need(len(c) == m + 1 and all(abs(v) <= 1000 for v in c), "m + 1 numbers up to 1000")

need(AT == len(DATA), "extra lines at the end")

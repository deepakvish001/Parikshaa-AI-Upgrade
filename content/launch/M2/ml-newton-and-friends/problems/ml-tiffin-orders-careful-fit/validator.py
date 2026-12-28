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
    head = line().split()
    need(len(head) == 3, "n, tries and damp")
    n, tries, damp = int(head[0]), int(head[1]), float(head[2])
    need(1 <= n <= 40000 and 1 <= tries <= 40 and 0.0001 <= damp <= 1000, "n, tries and damp in range")
    total += n
    p = [float(v) for v in line().split()]
    need(len(p) == 3 and abs(p[0]) <= 20 and -2 <= p[1] <= 1.5 and abs(p[2]) <= 20, "start values in range")
    x = [float(v) for v in line().split()]
    need(len(x) == n and all(0 <= v <= 3 for v in x), "n times from 0 to 3")
    y = [float(v) for v in line().split()]
    need(len(y) == n and all(-100 <= v <= 1000 for v in y), "n order counts from -100 to 1000")
need(total <= 40000, "the sum of n is at most 40000")

need(AT == len(DATA), "extra lines at the end")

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
    need(len(head) == 3, "N, k and v0")
    n, k, v0 = int(head[0]), int(head[1]), float(head[2])
    need(1 <= n <= 100000 and 1 <= k <= 20 and 0.001 <= v0 <= 1000, "N, k or v0 is out of range")
    total += n
    g = [float(v) for v in line().split()]
    need(len(g) == n and all(v == 0 or 0.0001 <= v <= 1000 for v in g), "N gains, 0 or from 0.0001 to 1000")
    r = [float(v) for v in line().split()]
    need(len(r) == k and all(0.0001 <= v <= 1e9 for v in r), "k targets")
    need(all(v <= v0 or v >= 1.01 * v0 * (1 - 1e-12) for v in r), "a target above v0 is at least 1.01 times v0")
need(total <= 100000, "the sum of N is at most 100000")

need(AT == len(DATA), "extra lines at the end")

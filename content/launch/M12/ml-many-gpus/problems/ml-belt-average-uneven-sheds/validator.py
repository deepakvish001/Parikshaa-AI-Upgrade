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
rows = 0
work = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 5 and all(v.isdigit() for v in head[:4]), "n d k steps lr")
    n, d, k, steps = (int(v) for v in head[:4])
    need(n >= 1 and 1 <= d <= 8 and 1 <= k <= 20 and steps <= 100, "n, d, k or steps out of range")
    need(0.001 <= float(head[4]) <= 0.01, "lr from 0.001 to 0.01")
    rows += n
    work += steps * k
    need(sum(ints(k, 0, 10000)) == n, "the sizes add up to n")
    w = line().split()
    need(len(w) == d and all(-3 <= float(v) <= 3 for v in w), "d weights from -3 to 3")
    for _ in range(n):
        r = line().split()
        need(len(r) == d + 2 and all(-3 <= float(v) <= 3 for v in r[:d]) and -20 <= float(r[d]) <= 20 and r[d + 1] in ("0", "1"), "a row holds d features, y and keep")
need(rows <= 10000, "the sum of n is at most 10000")
need(work <= 20000, "the sum of steps x k is at most 20000")

need(AT == len(DATA), "extra lines at the end")

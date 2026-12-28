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


import math
t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 4, "n, k, temperature and u")
    n, k, T, u = int(row[0]), int(row[1]), float(row[2]), float(row[3])
    need(1 <= n <= 50000 and 1 <= k <= n, "n up to 50000 and k up to n")
    need(T == 0 or 0.05 <= T <= 10, "temperature 0 or from 0.05 to 10")
    need(0.0001 <= u <= 0.9999, "u from 0.0001 to 0.9999")
    total += n
    s = [float(x) for x in line().split()]
    need(len(s) == n and all(-2000 <= x <= 2000 for x in s), "n scores from -2000 to 2000")
    if T:
        top = max(s)
        kept = sorted(sorted(range(n), key=lambda i: (-s[i], i))[:k])
        w = [math.exp((s[i] - top) / T) for i in kept]
        all_of_it, run = math.fsum(w), 0.0
        for v in w:
            run += v
            need(abs(run / all_of_it - u) > 1e-7, "u is too near a running sum")
need(total <= 100000, "the sum of n is at most 100000")

need(AT == len(DATA), "extra lines at the end")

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


import bisect

t = ints(1, 1, 40)[0]
area = draws = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 6, "six numbers")
    V, d, n, k = [int(x) for x in row[:4]]
    p, rate = float(row[4]), float(row[5])
    need(2 <= V <= 1000 and 1 <= d <= 32 and 1 <= n <= 5000 and 1 <= k <= 10, "sizes in range")
    need(0 <= p <= 1 and 0 < rate <= 10, "p and rate in range")
    area += V * d
    draws += n * k
    seen = ints(V, 0, 1000000)
    need(sum(seen) > 0, "at least one word was seen")
    w = [x ** p if x else 0.0 for x in seen]
    s, acc, run = sum(w), 0.0, []
    for x in w:
        acc += x / s
        run.append(acc)
    T = []
    for _ in range(2 * V):
        r = [float(x) for x in line().split()]
        need(len(r) == d and all(abs(x) <= 20 for x in r), "d values up to 20")
        T.append(r)
    top = max(sum(x * x for x in r) for r in T[:V]) * max(sum(x * x for x in r) for r in T[V:])
    for _ in range(n):
        r = line().split()
        need(len(r) == k + 2 and 0 <= int(r[0]) < V and 0 <= int(r[1]) < V, "two words and k numbers")
        for word in r[2:]:
            u = float(word)
            need(0 <= u < 1, "u from 0 to 1")
            q = bisect.bisect(run, u)
            need(u == 0 or all(abs(run[z] - u) >= 1e-9 for z in range(max(0, q - 1), min(V, q + 1))), "u is not on a running sum")
        if top > 1000000:
            need(abs(sum(x * y for x, y in zip(T[int(r[0])], T[V + int(r[1])]))) <= 1000, "a score is at most 1000")
need(area <= 32000 and draws <= 50000, "the sums over all cases are in range")

need(AT == len(DATA), "extra lines at the end")

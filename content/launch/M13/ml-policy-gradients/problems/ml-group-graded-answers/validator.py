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


def log_chance(h, W, v):
    z = [sum(a * row[j] for a, row in zip(h, W)) for j in range(len(W[0]))]
    top = max(z)
    return z[v] - top - math.log(sum(math.exp(x - top) for x in z))


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 6, "a case starts with 6 numbers")
    K, d, V, N = (int(x) for x in head[:4])
    need(1 <= N <= K and 1 <= d <= 6 and 2 <= V <= 12, "a size is out of range")
    need(0.05 <= float(head[4]) <= 0.9 and 0 <= float(head[5]) <= 5, "clip or beta is out of range")
    total += K
    for _ in range(N):
        g, r = line().split()
        need(0 <= int(g) <= 10 ** 9 and abs(float(r)) <= 100, "a group or a mark is out of range")
    words, seen = [], set()
    for _ in range(K):
        row = line().split()
        need(len(row) == 2 + d and 0 <= int(row[0]) < N and 0 <= int(row[1]) < V, "a token line is wrong")
        h = [float(x) for x in row[2:]]
        need(all(abs(x) <= 2 for x in h), "a number of H is out of range")
        seen.add(int(row[0]))
        words.append((int(row[1]), h))
    need(len(seen) == N, "every answer has a token")
    layers = []
    for _ in range(3):
        W = [[float(x) for x in line().split()] for _ in range(d)]
        need(all(len(row) == V and max(map(abs, row)) <= 1000 for row in W), "a layer is wrong")
        layers.append(W)
    for v, h in words:
        need(log_chance(h, layers[0], v) - log_chance(h, layers[1], v) <= math.log(1000), "a ratio is above 1000")
        for W in layers:
            need(all(abs(sum(a * row[j] for a, row in zip(h, W))) <= 2000 for j in range(V)), "a score is above 2000")
need(total <= 8000, "the sum of K is at most 8000")

need(AT == len(DATA), "extra lines at the end")

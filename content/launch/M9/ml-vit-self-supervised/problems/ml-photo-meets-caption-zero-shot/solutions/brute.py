import sys
import math


def unit(v):
    size = math.sqrt(sum(x * x for x in v))
    return [x / size for x in v]


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def log_share(scores, at):
    top = max(scores)
    return scores[at] - top - math.log(sum(math.exp(x - top) for x in scores))


def solve(photos, captions, field, s, cap, prompts):
    alpha = min(math.exp(s), cap)
    P = [unit(v) for v in photos]
    C = [unit(v) for v in captions]
    n = len(P)
    total = 0.0
    for i in range(n):
        mates = [j for j in range(n) if field[j] == field[i]]
        across = [alpha * dot(P[i], C[j]) for j in range(n)]
        down = [alpha * dot(P[j], C[i]) for j in range(n)]
        for j in mates:
            total -= (log_share(across, j) + log_share(down, j)) / len(mates)
    crops = []
    for group in prompts:
        rows = [unit(v) for v in group]
        crops.append(unit([sum(col) / len(rows) for col in zip(*rows)]))
    names, sure = [], []
    for p in P:
        near = [dot(p, c) for c in crops]
        k = 0
        while near[k] < max(near) - 1e-9:
            k += 1
        names.append(k)
        sure.append(math.exp(log_share([alpha * x for x in near], k)))
    return total / (2 * n), names, sure


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n, d, k, m = map(int, lines[at].split())
        s, cap = map(float, lines[at + 1].split())
        field = list(map(int, lines[at + 2].split()))
        at += 3
        rows = [list(map(float, x.split())) for x in lines[at:at + 2 * n + k * m]]
        at += 2 * n + k * m
        rest = rows[2 * n:]
        prompts = [rest[i * m:(i + 1) * m] for i in range(k)]
        loss, names, sure = solve(rows[:n], rows[n:2 * n], field, s, cap, prompts)
        print("%.6f" % loss)
        print(" ".join(map(str, names)))
        print(" ".join("%.6f" % x for x in sure))


main()

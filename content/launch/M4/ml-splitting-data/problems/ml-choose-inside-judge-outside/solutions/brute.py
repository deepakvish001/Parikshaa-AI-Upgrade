import sys


def slope(days, brake):
    top = sum(a * b for a, b, _ in days)
    bottom = brake + sum(a * a for a, _, _ in days)
    return top / bottom if bottom else 0.0


def misses(days, w):
    return sum((b - w * a) ** 2 for a, b, _ in days)


def choose(errors, brakes):
    low = min(errors)
    return max(b for b, e in zip(brakes, errors) if e <= low + 0.000001)


def tested(days, piles, brake):
    total = 0.0
    for v in piles:
        w = slope([d for d in days if d[2] != v], brake)
        total += misses([d for d in days if d[2] == v], w)
    return total / len(days)


def honest_choice(x, y, fold, k, brakes):
    days = list(zip(x, y, fold))
    picked, total = [], 0.0
    for o in range(k):
        inside = [d for d in days if d[2] != o]
        others = [v for v in range(k) if v != o]
        best = choose([tested(inside, others, b) for b in brakes], brakes)
        picked.append(best)
        total += misses([d for d in days if d[2] == o], slope(inside, best))
    errors = [tested(days, range(k), b) for b in brakes]
    best = choose(errors, brakes)
    return picked, total / len(days), best, errors[brakes.index(best)]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, k, m = data[at:at + 3]
        at += 3
        brakes = data[at:at + m]
        at += m
        x, y, fold = (data[at + i * n:at + (i + 1) * n] for i in range(3))
        at += 3 * n
        picked, honest, best, easy = honest_choice(x, y, fold, k, brakes)
        print(*picked)
        print("%.6f %d %.6f" % (honest, best, easy))


main()

import sys


def spread(values):
    mean = sum(values) / len(values)
    return sum((v - mean) ** 2 for v in values) / len(values)


def split_brands(brand, cost, k):
    seen = sorted(set(brand))
    n = len(cost)
    found = []
    for mask in range(1, 2 ** len(seen) - 1):
        group = [b for i, b in enumerate(seen) if mask >> i & 1]
        a = [c for b, c in zip(brand, cost) if b in group]
        z = [c for b, c in zip(brand, cost) if b not in group]
        if sum(a) * len(z) > sum(z) * len(a):
            continue
        fall = spread(cost) - len(a) / n * spread(a) - len(z) / n * spread(z)
        found.append((fall, group))
    if not found:
        return [], 0.0
    top = max(f for f, _ in found)
    if top < 1e-9:
        return [], 0.0
    fall, group = min((x for x in found if x[0] > top - 1e-9), key=lambda x: len(x[1]))
    return group, fall


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, k = data[at], data[at + 1]
        at += 2
        brand = data[at:at + n]
        at += n
        cost = data[at:at + n]
        at += n
        group, fall = split_brands(brand, cost, k)
        print(" ".join(["%.6f" % fall, str(len(group))] + [str(b) for b in group]))


main()

import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, k, q = (next(data) for _ in range(4))
    links = [(next(data), next(data), next(data)) for _ in range(m)]
    hired = [(next(data), next(data)) for _ in range(k)]
    nights = [[next(data) for _ in range(k)] for _ in range(q)]
    splits = []
    for bits in range(1 << (n - 2)):
        side = {1} | {v for v in range(2, n) if bits >> (v - 2) & 1}
        fixed = sum(c for u, v, c in links if u in side and v not in side)
        used = [i for i, (u, v) in enumerate(hired) if u in side and v not in side]
        splits.append((fixed, used))
    for night in nights:
        print(min(fixed + sum(night[i] for i in used) for fixed, used in splits))


main()

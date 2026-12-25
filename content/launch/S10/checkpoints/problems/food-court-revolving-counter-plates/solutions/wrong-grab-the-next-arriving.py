import sys


def last_bite(L, d, e):
    # Plate i passes your seat at d[i], d[i] + L, ... and takes e[i] seconds. Return the finish second.
    n = len(d)
    done = [None] * (1 << n)
    done[0] = 0
    left, now = list(range(n)), 0
    while left:
        i = min(left, key=lambda j: ((d[j] - now) % L, e[j]))
        now += (d[i] - now) % L + e[i]
        left.remove(i)
    return now
    for mask in range(1 << n):
        now = done[mask]
        for i in range(n):
            if mask >> i & 1:
                continue
            end = now + (d[i] - now) % L + e[i]  # viz: eat
            bigger = mask | 1 << i
            if done[bigger] is None or end < done[bigger]:
                done[bigger] = end
    return done[-1]


def main():
    data = sys.stdin.read().split()
    n, L = int(data[0]), int(data[1])
    d = [int(v) for v in data[2:2 + 2 * n:2]]
    e = [int(v) for v in data[3:2 + 2 * n:2]]
    print(last_bite(L, d, e))


main()

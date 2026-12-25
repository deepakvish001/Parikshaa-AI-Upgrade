import sys
from collections import deque


def best_earnings(n, E, B, w, v):
    # w and v are 0-based lists of the n hours. Return the largest total pay.
    P = [0] * (n + 1)
    for i in range(n):
        P[i + 1] = P[i] + w[i]
    f0 = [0] * (n + 2)
    f1 = [0] * (n + 2)

    def add(q, f, j):
        while q and f[q[-1]] >= f[j]:
            q.pop()
        q.append(j)

    def least(q, f, i, limit):
        while P[i - 1] - P[q[0]] > limit:
            q.popleft()
        return f[q[0]]

    plain, kept, drink = deque(), deque(), deque()
    for i in range(1, n + 2):
        add(plain, f0, i - 1)
        add(kept, f1, i - 1)
        add(drink, f0, i - 1)
        here = v[i - 1] if i <= n else 0
        f0[i] = here + least(plain, f0, i, B)
        f1[i] = here + min(least(kept, f1, i, E), least(drink, f0, i, B))  # viz: rest
    return sum(v) - f0[n + 1]


def main():
    data = sys.stdin.read().split()
    n, E, B = int(data[0]), int(data[1]), int(data[2])
    w = [int(x) for x in data[3:3 + n]]
    v = [int(x) for x in data[3 + n:3 + 2 * n]]
    print(best_earnings(n, E, B, w, v))


main()

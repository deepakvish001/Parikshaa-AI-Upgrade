import sys


P = 998244353


def shoot_stats(n, t, a, b, w):
    # Scene v takes t[v] minutes; follow-up i goes from a[i] to b[i] with weight w[i]. Return (average, variance) mod P.
    out = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for u, v, weight in zip(a, b, w):
        out[u].append((v, weight))
        waiting[v] += 1
    order = [v for v in range(1, n + 1) if waiting[v] == 0]
    for v in order:
        for u, _ in out[v]:
            waiting[u] -= 1
            if waiting[u] == 0:
                order.append(u)
    first = [0] * (n + 1)
    second = [0] * (n + 1)
    for v in reversed(order):
        total = mean = square = 0
        for u, weight in out[v]:
            total += weight
            mean += weight * first[u]
            square += weight * second[u]
        if total:
            share = pow(total, P - 2, P)
            mean = mean * share % P
            square = square * share % P
        first[v] = (t[v] + mean) % P
        second[v] = (t[v] * t[v] + 2 * t[v] * mean + square) % P  # viz: scene
    spread = [0] * (n + 1)
    for v in reversed(order):
        total = sum(weight for _, weight in out[v])
        if total:
            spread[v] = sum(weight * spread[u] for u, weight in out[v]) * pow(total, P - 2, P) % P
    return first[1], spread[1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    t = [0] + data[2:2 + n]
    rest = data[2 + n:]
    print(*shoot_stats(n, t, rest[0:3 * m:3], rest[1:3 * m:3], rest[2:3 * m:3]))


main()

import sys
from itertools import accumulate


def count_pairs(n, L, a):
    # Return the number of pairs i < j whose lamps blink together by second L.
    top = max(a)
    cnt = [0] * (top + 1)
    for x in a:
        cnt[x] += 1
    mu = [0, 1] + [0] * top
    for i in range(1, top + 1):
        if mu[i]:
            for j in range(2 * i, top + 1, i):
                mu[j] -= mu[i]
    parts = [[] for _ in range(top + 1)]  # parts[D]: (g, sign) with D / g squarefree
    for d in range(1, top + 1):
        if mu[d]:
            for g in range(1, top // d + 1):
                parts[g * d].append((g, mu[d]))
    ordered = 0  # pairs (i, j) in both orders, and i = j too
    for D in range(1, top + 1):
        c = cnt[::D]  # c[u]: lamps with period D * u
        pre = list(accumulate(c))
        K, lamps = len(c) - 1, pre[-1]
        here = 0
        if lamps:
            used = [u for u in range(1, K + 1) if c[u]]
            for g, sign in parts[D]:
                T = L * g // (D * D)
                if T >= K * K:
                    here += sign * lamps * lamps
                elif T:
                    here += sign * sum([c[u] * pre[T // u if T < K * u else K] for u in used])
        ordered += here  # viz: divisor
    alone = sum(1 for x in a if x <= L)
    return (ordered - alone) // 2


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, L = data[0], data[1]
    print(count_pairs(n, L, data[2:2 + n]))


main()

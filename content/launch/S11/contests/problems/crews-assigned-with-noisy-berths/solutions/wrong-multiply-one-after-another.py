import sys
import heapq

MOD = 998244353
WIDTH = 10


def times(a, b):
    packed_a = int.from_bytes(b"".join(v.to_bytes(WIDTH, "little") for v in a), "little")
    packed_b = int.from_bytes(b"".join(v.to_bytes(WIDTH, "little") for v in b), "little")
    size = len(a) + len(b) - 1
    raw = (packed_a * packed_b).to_bytes(size * WIDTH + WIDTH, "little")
    return [int.from_bytes(raw[i * WIDTH:(i + 1) * WIDTH], "little") % MOD for i in range(size)]


def count_plans(m, x, y, t):
    # x and y are the two noisy cabins of each crew. Return the count mod 998244353.
    n = len(x)
    top = m + 2 * n + 3
    fact = [1] * top
    for i in range(1, top):
        fact[i] = fact[i - 1] * i % MOD
    inv = [1] * top
    inv[-1] = pow(fact[-1], MOD - 2, MOD)
    for i in range(top - 1, 0, -1):
        inv[i - 1] = inv[i] * i % MOD

    def choose(a, b):
        return fact[a] * inv[b] % MOD * inv[a - b] % MOD if 0 <= b <= a else 0

    links = [[] for _ in range(n + m + 1)]
    for i in range(n):
        for cabin in {x[i], y[i]}:
            links[i].append(n + cabin)
            links[n + cabin].append(i)
    seen = [False] * (n + m + 1)
    heap = []
    for start in range(n):
        if seen[start]:
            continue
        seen[start] = True
        stack = [start]
        vertices = ends = 0
        while stack:
            v = stack.pop()
            vertices += 1
            ends += len(links[v])
            for u in links[v]:
                if not seen[u]:
                    seen[u] = True
                    stack.append(u)
        edges = ends // 2
        if edges == vertices:
            poly = [edges * choose(edges - k, k) % MOD * pow(edges - k, MOD - 2, MOD) % MOD for k in range(edges // 2 + 1)]
        else:
            poly = [choose(edges - k + 1, k) for k in range((edges + 1) // 2 + 1)]  # viz: part
        heapq.heappush(heap, (len(poly), len(heap), poly))
    order = len(heap)
    ways = [1]
    for _, _, poly in heap:
        grown = [0] * (len(ways) + len(poly) - 1)
        for i, v in enumerate(ways):
            for j, w in enumerate(poly):
                grown[i + j] = (grown[i + j] + v * w) % MOD
        ways = grown
    total = 0
    for k in range(t, len(ways)):
        term = choose(k, t) * ways[k] % MOD * fact[m - k] % MOD * inv[m - n] % MOD
        total += -term if (k - t) % 2 else term  # viz: sign
    return total % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, t = data[:3]
    print(count_plans(m, data[3:3 + 2 * n:2], data[4:4 + 2 * n:2], t))


main()

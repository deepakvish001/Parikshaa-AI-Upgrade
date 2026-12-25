import sys


M = 1000000007


def count_rings(k, queries):
    k = min(k, 3)
    top = max(queries)
    fact = [1] * (top + 1)
    for i in range(1, top + 1):
        fact[i] = fact[i - 1] * i % M
    inv = [1] * (top + 1)
    inv[top] = pow(fact[top], M - 2, M)
    for i in range(top, 0, -1):
        inv[i - 1] = inv[i] * i % M
    ways = [0] * (top + 1)
    ways[0] = 1
    running = 0
    for n in range(1, top + 1):
        if n >= k:
            running = (running + ways[n - k] * inv[n - k]) % M  # viz: add
        ways[n] = fact[n - 1] * running % M  # viz: ring
    return [ways[n] for n in queries]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    print("\n".join(map(str, count_rings(data[1], data[2:]))))


main()

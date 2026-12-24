import sys


def count_routes(n, canals):
    # canals is a list of (u, v, w). Return the number of routes modulo 1000000007.
    mod = 1000000007
    out = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for u, v, w in canals:
        out[u].append((v, w))
        waiting[v] += 1
    order = [g for g in range(1, n + 1) if waiting[g] == 0]
    clean = [0] * (n + 1)
    leaky = [0] * (n + 1)
    clean[1] = 1
    for g in order:
        for v, w in out[g]:
            if w:
                leaky[v] = (leaky[v] + clean[g]) % mod
            else:
                clean[v] = (clean[v] + clean[g]) % mod
                leaky[v] = (leaky[v] + leaky[g]) % mod
            waiting[v] -= 1  # viz: pass
            if waiting[v] == 0:
                order.append(v)
    return (clean[n] + leaky[n]) % mod


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    canals = [tuple(int(x) for x in data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
    print(count_routes(n, canals))


main()

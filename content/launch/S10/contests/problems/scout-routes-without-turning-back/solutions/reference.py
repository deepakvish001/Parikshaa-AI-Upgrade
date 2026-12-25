import sys
from operator import mul

MOD = 1000000007


def times(x, y):
    cols = list(zip(*y))
    return [[sum(map(mul, row, col)) % MOD for col in cols] for row in x]


def count_routes(n, trails, s, t, steps):
    # trails is a list of (a, b), posts are 1-based. Return the number of routes modulo MOD.
    adj = [[0] * n for _ in range(n)]
    deg = [0] * n
    for a, b in trails:
        adj[a - 1][b - 1] = adj[b - 1][a - 1] = 1
        deg[a - 1] += 1
        deg[b - 1] += 1
    s -= 1
    t -= 1
    if steps == 0:
        return int(s == t)
    if steps == 1:
        return adj[s][t]
    one = [adj[i][t] for i in range(n)]
    two = [sum(map(mul, adj[i], one)) for i in range(n)]
    two[t] -= deg[t]
    size = 2 * n
    step = [[0] * size for _ in range(size)]
    for i in range(n):
        step[i][:n] = adj[i]
        step[i][n + i] = (1 - deg[i]) % MOD  # viz: post
        step[n + i][i] = 1
    vec = [x % MOD for x in two + one]
    power = steps - 2
    while power:
        if power & 1:
            vec = [sum(map(mul, row, vec)) % MOD for row in step]
        power >>= 1
        if power:
            step = times(step, step)
    return vec[s]


def main():
    data = sys.stdin.read().split()
    n, m, s, t, steps = [int(x) for x in data[:5]]
    trails = [(int(data[5 + 2 * i]), int(data[6 + 2 * i])) for i in range(m)]
    print(count_routes(n, trails, s, t, steps))


main()

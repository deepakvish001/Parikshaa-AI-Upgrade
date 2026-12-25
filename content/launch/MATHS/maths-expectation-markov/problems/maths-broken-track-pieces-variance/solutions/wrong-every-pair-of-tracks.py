import sys


def piece_variance(n, p, parent):
    # p[i] is a percent, parent[i] the parent of station i (i = 2..n). Return the variance mod 998244353.
    mod = 998244353
    inv = pow(100, -1, mod)
    q = [x * inv % mod for x in p]
    total = 0
    for i in range(1, n + 1):
        total += q[i] * (1 - q[i])
    near = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        u = parent[v]
        both = q[u] * q[v] % mod
        total += both * (1 - both) - 2 * both * (2 - q[u] - q[v])  # viz: track
        near[u].append(q[v])
        near[v].append(q[u])
    for i in range(1, n + 1):
        w = q[i] * (1 - q[i]) % mod
        for a in range(len(near[i])):
            for b in range(len(near[i])):
                if a != b:
                    total = (total + w * near[i][a] * near[i][b]) % mod
    return total % mod


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [0] + [int(x) for x in data[1:n + 1]]
    parent = [0, 0] + [int(x) for x in data[n + 1:]]
    print(piece_variance(n, p, parent))


main()

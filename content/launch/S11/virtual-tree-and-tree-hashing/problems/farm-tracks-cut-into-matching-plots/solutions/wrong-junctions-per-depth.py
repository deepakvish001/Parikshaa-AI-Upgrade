import sys


def plot_counts(n, parent):
    # parent[i] is the junction above i, for i = 2..n. Return the good values of k, increasing.
    mod = (1 << 61) - 1
    salt, shift = 1234567891011121, 998877665544332211
    size = [1] * (n + 1)
    for v in range(n, 1, -1):
        size[parent[v]] += size[v]
    good = []
    for s in range(n, 0, -1):
        if n % s:
            continue
        gates = [v for v in range(1, n + 1) if size[v] % s == 0]  # viz: cut
        if len(gates) != n // s:
            continue
        code = [1] * (n + 1)
        for v in range(n, 1, -1):
            if size[v] % s:
                x = code[v]
                p = parent[v]
                code[p] = (code[p] + (x ^ salt) * (x + shift)) % mod
        depth, gate, seen = [0] * (n + 1), [0] * (n + 1), {}
        for v in range(1, n + 1):
            if size[v] % s:
                gate[v], depth[v] = gate[parent[v]], depth[parent[v]] + 1
            else:
                gate[v] = v
            seen.setdefault(gate[v], []).append(depth[v])
        if len({tuple(sorted(levels)) for levels in seen.values()}) == 1:
            good.append(n // s)
    return good


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:]]
    good = plot_counts(n, parent)
    print(len(good))
    print(*good)


main()

import sys


def winning_moves(n, parent, crates):
    # parent[i] is p_i for i = 2..n; crates[i] is a_i; both are 1-based lists. Return n numbers.
    colour = [0] * (n + 1)
    for i in range(2, n + 1):
        colour[i] = colour[parent[i]] ^ 1
    xor = [0, 0]
    for v in range(1, n + 1):
        xor[colour[v] ^ 1] ^= crates[v]

    def good(c, child, up):
        need = (crates[up] ^ xor[c]) - crates[up]
        return 1 if 0 < need <= crates[child] else 0

    odd = [0, 0]
    for v in range(1, n + 1):
        c = colour[v] ^ 1  # viz: odd
        if crates[v] ^ xor[c] < crates[v]:
            odd[c] += 1
    even = [[0] * (n + 1), [0] * (n + 1)]
    for i in range(2, n + 1):
        even[colour[i]][1] += good(colour[i], i, parent[i])
    for i in range(2, n + 1):
        p = parent[i]
        c = colour[i]
        even[0][i] = even[0][p]
        even[1][i] = even[1][p]
        even[c][i] -= good(c, i, p)
        even[c ^ 1][i] += good(c ^ 1, p, i)  # viz: turn
    out = []
    for r in range(1, n + 1):
        total = 0
        for v in range(1, n + 1):
            if v != r:
                total ^= crates[v]
        out.append(sum(1 for v in range(1, min(n, 50) + 1) if v != r and crates[v] ^ total < crates[v]))
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    parent = [0, 0] + data[1:n]
    crates = [0] + data[n:2 * n]
    print(*winning_moves(n, parent, crates))


main()

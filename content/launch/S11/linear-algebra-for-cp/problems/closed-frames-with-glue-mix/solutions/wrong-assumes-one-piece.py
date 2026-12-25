import sys


def closed_frames(n, rods, asks):
    parent = list(range(n + 1))
    value = [0] * (n + 1)

    def find(x):
        path = []
        while parent[x] != x:
            path.append(x)
            x = parent[x]
        total = 0
        for y in reversed(path):
            total ^= value[y]
            value[y] = total
            parent[y] = x
        return x

    m_total = len(rods)
    basis = [0] * 30
    rank = 0
    cycles = 0
    for u, v, w in rods:
        a, b = find(u), find(v)
        mix = value[u] ^ value[v] ^ w
        if a != b:
            parent[a] = b
            value[a] = mix  # viz: join
            continue
        cycles += 1  # viz: cycle
        while mix:
            top = mix.bit_length() - 1
            if not basis[top]:
                basis[top] = mix
                rank += 1
                break
            mix ^= basis[top]
    ways = pow(2, max(0, m_total - n + 1 - rank), 1000000007)
    out = []
    for t in asks:
        while t:
            top = t.bit_length() - 1
            if not basis[top]:
                break
            t ^= basis[top]
        out.append(0 if t else ways)
    return out


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    rods = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    print(*closed_frames(n, rods, data[3 + 3 * m:]))


main()

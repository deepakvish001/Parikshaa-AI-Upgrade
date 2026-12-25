import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    near = [[] for _ in range(n + 1)]
    for i in range(3, 3 + 3 * m, 3):
        u, v, w = data[i : i + 3]
        near[u].append((v, w))
        near[v].append((u, w))
    part = [0] * (n + 1)
    value = [0] * (n + 1)
    depth = [0] * (n + 1)
    bases = {}
    for s in range(1, n + 1):
        if part[s]:
            continue
        part[s] = s
        basis = [0] * 30
        stack = [s]
        while stack:
            x = stack.pop()
            for y, w in near[x]:
                if not part[y]:
                    part[y] = s
                    value[y] = value[x] ^ w
                    depth[y] = depth[x] + 1
                    stack.append(y)
                else:
                    loop = value[x] ^ value[y] ^ w
                    while loop:
                        h = loop.bit_length() - 1
                        if not basis[h]:
                            basis[h] = loop
                            break
                        loop ^= basis[h]
        bases[s] = basis
    for i in range(3 + 3 * m, len(data), 3):
        a, b, p = data[i : i + 3]
        best = -1
        if part[a] == part[b] and (depth[a] + depth[b]) % 2 == p:
            best = value[a] ^ value[b]
            for vector in reversed(bases[part[a]]):
                best = max(best, best ^ vector)
        print(best)


main()

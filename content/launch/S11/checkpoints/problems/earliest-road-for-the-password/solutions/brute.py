import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    roads = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    for i in range(q):
        a, b, c = data[3 + 3 * m + 3 * i:6 + 3 * m + 3 * i]
        near = {}
        answer = -1
        for t in range(m + 1):
            if t:
                u, v, w = roads[t - 1]
                near.setdefault(u, []).append((v, w))
                near.setdefault(v, []).append((u, w))
            value = {a: 0}
            todo = [a]
            loops = []
            for x in todo:
                for y, w in near.get(x, []):
                    if y not in value:
                        value[y] = value[x] ^ w
                        todo.append(y)
                    else:
                        loops.append(value[x] ^ w ^ value[y])
            if b not in value:
                continue
            basis = []
            for z in loops:
                for p in basis:
                    z = min(z, z ^ p)
                if z:
                    basis.append(z)
                    basis.sort(reverse=True)
            z = c ^ value[b]
            for p in basis:
                z = min(z, z ^ p)
            if z == 0:
                answer = t
                break
        print(answer)


main()

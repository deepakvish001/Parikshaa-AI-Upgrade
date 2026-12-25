import sys


def costly_towers(n, edges):
    # edges is a list of pairs (u, v), towers are 1..n.
    near = [[] for _ in range(n + 1)]
    for u, v in edges:
        near[u].append(v)
        near[v].append(u)
    band = [-1] * (n + 1)
    total = [0, 0]
    for s in range(1, n + 1):
        if band[s] >= 0:
            continue
        band[s] = 0
        group = [s]
        count = [1, 0]
        for a in group:
            for b in near[a]:
                if band[b] < 0:
                    band[b] = 1 - band[a]  # viz: paint
                    count[band[b]] += 1
                    group.append(b)
                elif band[b] == band[a]:
                    return -1
        total[0] += count[0]
        total[1] += count[1]
    return min(total)


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    edges = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    print(costly_towers(n, edges))


main()

import sys

def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    roads = list(zip(data[3::3], data[4::3], data[5::3]))
    out = []
    for party in range(1, k + 1):
        parent = list(range(n + 1))
        size = [1] * (n + 1)
        pairs = 0
        for u, v, g in roads:
            if g == party:
                continue
            while parent[u] != u:
                parent[u] = parent[parent[u]]
                u = parent[u]
            while parent[v] != v:
                parent[v] = parent[parent[v]]
                v = parent[v]
            if u != v:
                if size[u] < size[v]:
                    u, v = v, u
                pairs += size[u] * size[v]
                parent[v] = u
                size[u] += size[v]
        out.append(pairs)
    print("\n".join(map(str, out)))

main()

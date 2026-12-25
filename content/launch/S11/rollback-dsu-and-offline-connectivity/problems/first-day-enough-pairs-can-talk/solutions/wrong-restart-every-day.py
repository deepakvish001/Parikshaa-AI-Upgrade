import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, need = data[:3]
    tubes = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    out = []
    for start in range(m):
        parent, size = {}, {}
        pairs = 0
        answer = -1
        for day in range(start, m):
            ends = []
            for x in tubes[day]:
                while x in parent:
                    if parent[x] in parent:
                        parent[x] = parent[parent[x]]
                    x = parent[x]
                ends.append(x)
            a, b = ends
            if a != b:
                pairs += size.get(a, 1) * size.get(b, 1)
                parent[b] = a
                size[a] = size.get(a, 1) + size.get(b, 1)
            if pairs >= need:
                answer = day + 1
                break
        out.append(answer)
    print(*out)


main()

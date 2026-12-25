import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    tracks = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]

    def distances(start):
        d = [10 ** 18] * (n + 1)
        d[start] = 0
        changed = True
        while changed:
            changed = False
            for u, v, w in tracks:
                if d[u] + w < d[v]:
                    d[v], changed = d[u] + w, True
                if d[v] + w < d[u]:
                    d[u], changed = d[v] + w, True
        return d

    first, last = distances(1), distances(n)
    total = first[n]
    out = []
    for x in data[3 + 3 * m:]:
        places = 0
        if total < 10 ** 18:
            for v in range(1, n + 1):
                if first[v] == x and first[v] + last[v] == total:
                    places += 1
            for u, v, w in tracks:
                for a, b in ((u, v), (v, u)):
                    if first[a] + w + last[b] == total and first[a] < x < first[a] + w:
                        places += 1
        out.append(places)
    print(*out)


main()

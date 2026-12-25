import sys


def main():
    d = sys.stdin.read().split()
    n, s, t = int(d[0]), d[1], d[2]
    other = {"L": "R", "R": "L"}
    dist = {s: 0}
    front = [s]
    while front:
        nxt = []
        for u in front:
            for i in range(n):
                j = (i + 1) % n
                if u[i] == u[j]:
                    v = list(u)
                    v[i] = v[j] = other[u[i]]
                    v = "".join(v)
                    if v not in dist:
                        dist[v] = dist[u] + 1
                        nxt.append(v)
        front = nxt
    print(dist.get(t, -1))


main()

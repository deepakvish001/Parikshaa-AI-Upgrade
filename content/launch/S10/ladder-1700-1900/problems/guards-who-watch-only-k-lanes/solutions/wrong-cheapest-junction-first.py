import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K = data[0], data[1]
    c = data[2:2 + n]
    near = [[] for _ in range(n)]
    for i, p in enumerate(data[2 + n:], 1):
        near[i].append(p - 1)
        near[p - 1].append(i)
    watched = set()
    total = 0
    for v in sorted(range(n), key=lambda v: c[v]):
        free = [(min(u, v), max(u, v)) for u in near[v] if (min(u, v), max(u, v)) not in watched][:K]
        if free:
            total += c[v]
            watched.update(free)
    print(total)


main()

import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    old = [(next(data), next(data), next(data)) for _ in range(n - 1)]
    for _ in range(q):
        k = next(data)
        tunnels = old + [(n + 1, next(data), next(data)) for _ in range(k)]
        inside = {1}
        total = 0
        while len(inside) < n + 1:
            cost, place = min((w, v if u in inside else u) for u, v, w in tunnels if (u in inside) != (v in inside))
            inside.add(place)
            total += cost
        print(total)


main()

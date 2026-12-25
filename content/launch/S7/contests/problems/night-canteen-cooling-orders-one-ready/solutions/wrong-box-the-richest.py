import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, T = data[0], data[1]
    dishes = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(n)]
    rich = max(range(n), key=lambda i: dishes[i][0])
    rest = [x for i, x in enumerate(dishes) if i != rich]
    rest.sort(key=lambda x: x[2] / x[1] if x[1] else float("inf"))
    best = [-(10 ** 18)] * (T + 1)
    best[0] = 0
    for v, d, t in rest:
        for j in range(T, t - 1, -1):
            if best[j - t] + v - d * j > best[j]:
                best[j] = best[j - t] + v - d * j
    print(dishes[rich][0] + max(best))


main()

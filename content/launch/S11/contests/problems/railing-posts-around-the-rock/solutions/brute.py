import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, z, k = data[0], data[1], data[2]
    p = data[3:3 + n]
    rocks = [(data[3 + n + 2 * i], data[4 + n + 2 * i]) for i in range(z)]
    for d in range(1, p[-1] - p[0] + 1):
        used = 0
        for a, b in zip(p, p[1:]):
            need = {a: 0}
            for spot in range(a + 1, b + 1):
                if spot < b and any(x < spot < y for x, y in rocks):
                    continue
                near = [need[s] for s in range(spot - d, spot) if s in need]
                if near:
                    need[spot] = min(near) + (spot < b)
            if b not in need:
                used = k + 1
                break
            used += need[b]
        if used <= k:
            print(d)
            return


main()

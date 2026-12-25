import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    tracks = [data[i:i + 4] for i in range(1, len(data), 4)]
    best = [0] * (n + 1)
    for chosen in range(1 << n):
        total = 0
        for u, v, a, b in tracks:
            ends = (chosen >> (u - 1) & 1) + (chosen >> (v - 1) & 1)
            if ends == 1:
                total += a
            elif ends == 2:
                total += b
        k = bin(chosen).count("1")
        best[k] = max(best[k], total)
    print(*best)


main()

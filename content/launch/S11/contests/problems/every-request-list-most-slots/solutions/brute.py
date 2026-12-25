import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    q = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    clash = [[q[i][0] <= q[j][1] and q[j][0] <= q[i][1] for j in range(n)] for i in range(n)]
    free = [True] * (1 << n)
    best = [0] * (1 << n)
    for mask in range(1, 1 << n):
        inside = [i for i in range(n) if mask >> i & 1]
        first = inside[0]
        rest = mask ^ (1 << first)
        free[mask] = free[rest] and not any(clash[first][j] for j in inside[1:])
        if free[mask]:
            best[mask] = len(inside)
        else:
            best[mask] = max(best[mask ^ (1 << i)] for i in inside)
    print(sum(best) % 998244353)


main()

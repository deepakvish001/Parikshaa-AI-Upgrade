import sys


def best_packing(n, A, C, weight, joy):
    best = [[0] * (C + 1) for _ in range(A + 1)]
    for i in range(n):
        w, j = weight[i], joy[i]
        for a in range(A, -1, -1):
            for c in range(C, -1, -1):
                if a >= w and best[a - w][c] + j > best[a][c]:
                    best[a][c] = best[a - w][c] + j
                if c >= w and best[a][c - w] + j > best[a][c]:
                    best[a][c] = best[a][c - w] + j
        now = best[A][C]  # viz: gift
    return best[A][C]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_packing(data[0], data[1], data[2], data[3::2], data[4::2]))


main()

import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    f = data[2:2 + m]
    cap = data[2 + m:2 + 2 * m]
    d = [data[2 + 2 * m + i * m: 2 + 2 * m + (i + 1) * m] for i in range(n)]
    held = [0] * m
    best = [-1]

    def place(i, paid):
        if best[0] >= 0 and paid >= best[0]:
            return
        if i == n:
            best[0] = paid
            return
        for j in range(m):
            if held[j] < cap[j]:
                rent = f[j] if held[j] == 0 else 0
                held[j] += 1
                place(i + 1, paid + rent + d[i][j])
                held[j] -= 1

    place(0, 0)
    print(best[0])


main()

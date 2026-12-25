import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    c = data[2:2 + m]
    d = [data[2 + m + i * m: 2 + m + (i + 1) * m] for i in range(n)]
    held = [0] * m
    best = [-1]

    def place(i, travel):
        if i == n:
            total = travel + sum(c[j] * held[j] * held[j] for j in range(m))
            if best[0] < 0 or total < best[0]:
                best[0] = total
            return
        for j in range(m):
            if d[i][j] >= 0:
                held[j] += 1
                place(i + 1, travel + d[i][j])
                held[j] -= 1

    place(0, 0)
    print(best[0])


main()

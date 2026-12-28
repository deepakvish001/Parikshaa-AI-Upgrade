import sys


def closest_pair(rows):
    n = len(rows)
    S = [[0.0] * n for _ in range(n)]
    for a in range(n):
        for b in range(n):
            top = left = right = 0
            for x, y in zip(rows[a], rows[b]):
                if x > 0 and y > 0:
                    top += x * y
                    left += x * x
                    right += y * y
            if left > 0:
                S[a][b] = top / (left ** 0.5 * right ** 0.5)
    pair = (0, 1)
    for a in range(n):
        for b in range(a + 1, n):
            if S[a][b] > S[pair[0]][pair[1]] + 1e-9:
                pair = (a, b)
    return S, pair


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m, axis = data[at:at + 3]
        at += 3
        rows = [data[at + i * m:at + i * m + m] for i in range(n)]
        at += n * m
        if axis == 1:
            rows = [[rows[i][j] for i in range(n)] for j in range(m)]
        S, pair = closest_pair(rows)
        print(pair[0], pair[1])
        for row in S:
            print(" ".join("%.8f" % v for v in row))


main()

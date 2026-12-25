import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, K = data[0], data[1]
    x = [data[2 + i * K : 2 + i * K + K] for i in range(n)]
    pages = [sum(column) for column in zip(*x)]
    small = [[float(a == b) for b in range(K)] for a in range(K)]
    result = 1.0
    for row in x[:-1]:
        lines = sum(a * b for a, b in zip(row, pages))
        if lines == 0:
            print(0)
            return
        result *= lines
        for a in range(K):
            for b in range(K):
                small[a][b] -= row[a] * row[b] / lines
    for a in range(K):
        pivot = max(range(a, K), key=lambda r: abs(small[r][a]))
        if abs(small[pivot][a]) < 1e-9:
            print(0)
            return
        if pivot != a:
            small[a], small[pivot] = small[pivot], small[a]
            result = -result
        result *= small[a][a]
        for r in range(a + 1, K):
            times = small[r][a] / small[a][a]
            for b in range(a, K):
                small[r][b] -= times * small[a][b]
    print(round(result) % 1000000007)


main()

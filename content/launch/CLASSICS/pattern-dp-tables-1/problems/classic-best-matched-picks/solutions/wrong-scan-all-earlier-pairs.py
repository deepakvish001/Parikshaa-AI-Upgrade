import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    a = data[2:2 + n]
    b = data[2 + n:2 + n + m]
    ending = [[0] * m for _ in range(n)]
    best = a[0] * b[0]
    for i in range(n):
        for j in range(m):
            before = 0
            for p in range(i):
                for q in range(j):
                    if ending[p][q] > before:
                        before = ending[p][q]
            ending[i][j] = a[i] * b[j] + before
            best = max(best, ending[i][j])
    print(best)


main()

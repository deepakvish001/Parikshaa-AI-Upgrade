import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    b = data[3:3 + n]
    at = 3 + n
    cables = sorted((data[at + 3 * i + 2], data[at + 3 * i] - 1, data[at + 3 * i + 1] - 1) for i in range(m))
    at += 3 * m
    for i in range(q):
        a, c = data[at + 2 * i] - 1, data[at + 2 * i + 1] - 1
        root = list(range(n))
        total = list(b)

        def find(x):
            while root[x] != x:
                root[x] = root[root[x]]
                x = root[x]
            return x

        answer = 0 if a == c and b[a] >= 0 else -1
        j = 0
        while answer < 0 and j < m:
            w = cables[j][0]
            while j < m and cables[j][0] == w:
                x, y = find(cables[j][1]), find(cables[j][2])
                if x != y:
                    root[x] = y
                    total[y] += total[x]
                j += 1
            if find(a) == find(c) and total[find(a)] >= 0:
                answer = w
        print(answer)


main()

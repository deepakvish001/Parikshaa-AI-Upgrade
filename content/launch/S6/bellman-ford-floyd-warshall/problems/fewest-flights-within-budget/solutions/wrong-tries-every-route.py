import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, budget, k = data[:4]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[4 + 3 * i:7 + 3 * i]
        out[u].append((v, w))

    def go(x, left, total):
        if left == 0:
            return x == n and total <= budget
        for v, w in out[x]:
            if go(v, left - 1, total + w):
                return True
        return False

    for length in range(1, k + 1):
        if go(1, length, 0):
            print(length)
            return
    print(-1)


main()

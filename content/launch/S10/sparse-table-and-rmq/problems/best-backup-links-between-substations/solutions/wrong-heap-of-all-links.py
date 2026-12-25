import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d, c, k = data[0], data[1], data[2], data[3]
    a = data[4:4 + n]
    import heapq
    worth = []
    for i in range(n):
        for j in range(i + 1, min(n, i + d + 1)):
            value = a[i] + a[j] - c * (j - i)
            if len(worth) < k:
                heapq.heappush(worth, value)
            elif value > worth[0]:
                heapq.heapreplace(worth, value)
    print(sum(worth))


main()

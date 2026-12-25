import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    lo = [int(x) for x in data[n + 1:2 * n]]
    hi = [int(x) for x in data[2 * n:3 * n - 1]]
    h = [a[0]]
    for i in range(1, n):
        h.append(min(max(a[i], h[-1] + lo[i - 1]), h[-1] + hi[i - 1]))
    print(sum(abs(x - y) for x, y in zip(a, h)))
    print(*h)


main()

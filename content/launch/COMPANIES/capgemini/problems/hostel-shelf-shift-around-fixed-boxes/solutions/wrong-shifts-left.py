import sys


def rotate_free(a, bolted, k):
    free = [i for i in range(len(a)) if bolted[i] == "."]
    m = len(free)
    if m == 0:
        return
    values = [a[i] for i in free]
    shift = k % m
    for i in range(m):
        a[free[(i - shift) % m]] = values[i]  # viz: move


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    rotate_free(a, data[2 + n], k)
    print(*a)


main()

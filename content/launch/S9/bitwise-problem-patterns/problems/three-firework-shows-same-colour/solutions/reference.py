import sys


def count_shows(n, k, a):
    # a[i] is the colour code of rocket i (0-indexed). Return the number of ways.
    total = 0
    for code in a:
        total ^= code
    now = behind = ready = ways = 0
    for j in range(n - 1):
        now ^= a[j]  # viz: walk
        if j >= k:
            behind ^= a[j - k]
            if behind == total:
                ready += 1  # viz: ready
        if now == 0:
            ways += ready
    return ways


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    print(count_shows(n, k, a))


main()

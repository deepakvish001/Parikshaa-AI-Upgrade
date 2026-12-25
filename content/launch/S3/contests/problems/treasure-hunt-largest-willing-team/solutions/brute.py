import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    pairs = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    best = 0
    for k in range(1, n + 1):
        count = 0
        for low, high in pairs:
            if low <= k <= high:
                count += 1
        if count >= k:
            best = k
    print(best)


main()

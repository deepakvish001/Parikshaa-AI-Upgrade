import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[:2]
    c = data[2:]
    rides = 0
    for s in range(n):
        total = 0
        for length in range(n):
            total += c[(s + length) % n]
            if total % k == 0:
                rides += 1
    print(rides)


main()

import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m, n, r = data[0], data[1], data[2]
    tokens = data[3:]
    k = 1
    while m ** k < n:
        k += 1
    beds = []
    for first in range(0, r - k + 1, k):
        value = 0
        for i in range(k):
            value += (tokens[first + i] - 1) * m ** (k - 1 - i)
        if value < (m ** k // n) * n:
            beds.append(value % n + 1)
    print(len(beds))
    if beds:
        print(*beds)


main()

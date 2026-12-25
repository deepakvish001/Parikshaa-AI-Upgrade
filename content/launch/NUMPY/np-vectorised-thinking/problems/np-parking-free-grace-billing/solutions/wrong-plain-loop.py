import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, q, g = data[at:at + 3]
        at += 3
        come = data[at:at + n]
        go = data[at + n:at + 2 * n]
        at += 2 * n
        for i in range(q):
            a, b = data[at + i], data[at + q + i]
            total = 0
            for j in range(n):
                low = max(a, come[j] + g)
                high = min(b, go[j])
                if high > low:
                    total += high - low
            print(total)
        at += 2 * q


main()

import sys


def queue_ways(a, b, c, m):
    row = [0] * (b + 1)
    for i in range(a + 1):
        left = 0
        for j in range(b + 1):
            if 0 <= c + i - j <= m:
                value = 1 if i == 0 and j == 0 else (row[j] + left) % 1000000007
            else:
                value = 0
            row[j] = left = value
        done = row[b]  # viz: row
    return done


def main():
    a, b, c, m = map(int, sys.stdin.read().split())
    print(queue_ways(a, b, c, m))


main()

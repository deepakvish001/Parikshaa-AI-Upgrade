import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    total = 0
    for i in range(1, n + 1):
        for j in range(1, n + 1):
            if i == j or i + j == n + 1:
                total += (i * j) % 10        # viz: tile
    print(total)                             # viz: print


main()

import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    k = int(data[1])                         # viz: read
    total = 0
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            print(i, "vs", j)                # viz: match
            total += 1
    print(total)                             # viz: total
    left = 0
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            if i == k or j == k:
                continue
            print(i, "vs", j)                # viz: kept
            left += 1
    print(left)                              # viz: left


main()

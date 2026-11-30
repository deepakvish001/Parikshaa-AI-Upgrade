import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    m = int(data[1])                         # viz: read
    total = 0
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            total += i * j                   # viz: add
    print(total)                             # viz: print


main()

import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                     # viz: read
    total = 0                            # viz: start
    for i in range(1, n + 1):            # fixed: n + 1, so that n itself is added
        total += i                       # viz: add
    print(total)                         # viz: done


main()

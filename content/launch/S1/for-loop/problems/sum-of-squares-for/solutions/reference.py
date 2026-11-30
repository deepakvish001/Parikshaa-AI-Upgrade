import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                     # viz: read
    total = 0                            # viz: start
    for i in range(1, n + 1):
        total += i * i                   # viz: add
    print(total)                         # viz: print


main()

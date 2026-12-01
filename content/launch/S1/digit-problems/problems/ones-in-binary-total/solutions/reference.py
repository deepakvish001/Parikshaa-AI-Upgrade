import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    ones = 0
    for i in range(1, n + 1):
        t = i                           # viz: pick
        while t > 0:
            ones = ones + t % 2         # viz: bit
            t = t // 2
    print(ones)                         # viz: print


main()

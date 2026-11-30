import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    total = 0
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            a = i
            b = j                            # viz: copy
            while b != 0:
                r = a % b
                a = b
                b = r
            total += a                       # viz: add
    print(total)                             # viz: print


main()

import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])                         # viz: read-t
    pos = 1
    for tc in range(1, t + 1):
        n = int(data[pos])                   # viz: read-n
        pos += 1
        total = 0                            # viz: reset
        for i in range(n):
            x = int(data[pos])
            pos += 1
            total += x                       # viz: add
        print(total)                         # viz: print


main()

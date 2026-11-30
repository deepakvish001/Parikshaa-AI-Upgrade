import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])                         # viz: read-t
    pos = 1
    for tc in range(1, t + 1):
        l = int(data[pos])
        w = int(data[pos + 1])               # viz: read-case
        pos += 2
        area = l * w                         # viz: multiply
        print(area)                          # viz: print


main()

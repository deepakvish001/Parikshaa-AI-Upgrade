import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])   # viz: read
    s = a + b                           # viz: add
    avg = s // 2                        # viz: halve
    print(avg)                          # viz: print


main()

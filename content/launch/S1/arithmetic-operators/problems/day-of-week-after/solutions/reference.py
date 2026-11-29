import sys


def main():
    data = sys.stdin.read().split()
    d, n = int(data[0]), int(data[1])   # viz: read
    s = d + n                           # viz: sum
    day = s % 7                         # viz: day
    print(day)                          # viz: print


main()

import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = data[1]   # s[0..n-1]: 'G' for a good day, 'B' for a bad day
    best = 0
    # TODO: the length of the longest stretch with more good days than bad days
    print(best)


main()

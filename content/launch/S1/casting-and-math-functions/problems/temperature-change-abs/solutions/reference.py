import sys


def main():
    data = sys.stdin.read().split()
    m, e = int(data[0]), int(data[1])       # viz: read
    change = abs(e - m)                     # viz: change
    low = min(m, e)                         # viz: low
    print(change, low)                      # viz: print


main()

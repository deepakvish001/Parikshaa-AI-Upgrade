import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])            # viz: read
    sq = n * n                  # viz: square
    cube = sq * n               # viz: cube
    print(cube)                 # viz: print


main()

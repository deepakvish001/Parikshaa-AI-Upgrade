import sys


def main():
    data = sys.stdin.read().split()
    s, k = int(data[0]), int(data[1])   # viz: read
    share = s // k                      # viz: share
    left = s % k                        # viz: left
    print(share, left)                  # viz: print


main()

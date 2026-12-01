import math
import sys


def main():
    data = sys.stdin.read().split()
    a = int(data[0])                        # viz: read
    root = math.sqrt(a)                     # viz: root
    side = round(root)                      # viz: round
    print(side)                             # viz: print


main()

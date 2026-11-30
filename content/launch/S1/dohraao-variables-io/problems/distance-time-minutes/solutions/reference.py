import sys


def main():
    data = sys.stdin.read().split()
    d, s = int(data[0]), int(data[1])       # viz: read
    num = d * 60 * 2 + s                    # viz: scale
    mins = num // (2 * s)                   # viz: divide
    print(mins)                             # viz: print


main()

import sys


def main():
    data = sys.stdin.read().split()
    o, t = int(data[0]), int(data[1])       # viz: read
    scaled = o * 100                        # viz: scale
    p = scaled // t                         # viz: divide
    print(p)                                # viz: print


main()

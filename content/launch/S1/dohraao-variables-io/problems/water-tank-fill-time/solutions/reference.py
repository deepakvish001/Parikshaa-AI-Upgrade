import sys


def main():
    data = sys.stdin.read().split()
    C, a, b = int(data[0]), int(data[1]), int(data[2])     # viz: read
    net = a - b                                            # viz: net
    T = (C + net - 1) // net                               # viz: ceil
    h, mm = T // 60, T % 60                                # viz: split
    print(T)
    print(f"{h}:{mm:02d}")                                 # viz: print


main()

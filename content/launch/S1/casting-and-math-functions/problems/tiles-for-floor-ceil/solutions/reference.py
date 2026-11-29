import sys


def main():
    data = sys.stdin.read().split()
    W, H, s = int(data[0]), int(data[1]), int(data[2])   # viz: read
    cols = (W + s - 1) // s                 # viz: cols
    rows = (H + s - 1) // s                 # viz: rows
    total = cols * rows                     # viz: total
    print(total)                            # viz: print


main()

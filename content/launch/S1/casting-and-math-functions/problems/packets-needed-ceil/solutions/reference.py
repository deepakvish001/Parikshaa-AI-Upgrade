import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])       # viz: read
    padded = n + k - 1                      # viz: pad
    boxes = padded // k                     # viz: divide
    print(boxes)                            # viz: print


main()

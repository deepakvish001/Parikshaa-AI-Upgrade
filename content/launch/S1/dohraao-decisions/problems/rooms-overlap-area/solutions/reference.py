import sys


def main():
    data = sys.stdin.read().split()
    x1, y1, x2, y2 = (int(v) for v in data[0:4])
    x3, y3, x4, y4 = (int(v) for v in data[4:8])            # viz: read
    w = min(x2, x4) - max(x1, x3)                           # viz: width
    h = min(y2, y4) - max(y1, y3)                           # viz: height
    area = w * h if w > 0 and h > 0 else 0                  # viz: area
    print(area)                                             # viz: print


main()

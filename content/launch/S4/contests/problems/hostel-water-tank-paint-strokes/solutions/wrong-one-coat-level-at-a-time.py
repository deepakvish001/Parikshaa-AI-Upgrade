import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:n + 1]]
    top = max(h)
    strokes = 0
    for level in range(1, top + 1):
        for i in range(n):
            if h[i] >= level and h[i - 1] < level:
                strokes += 1
    print(max(strokes, top))


main()

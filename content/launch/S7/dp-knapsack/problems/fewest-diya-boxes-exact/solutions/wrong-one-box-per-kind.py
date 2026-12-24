import sys


def fewest_boxes(n, x, size):
    none = x + 1
    fewest = [0] + [none] * x
    for s in size:
        for c in range(x, s - 1, -1):
            if fewest[c - s] + 1 < fewest[c]:
                fewest[c] = fewest[c - s] + 1
        now = fewest[x]  # viz: size
    return fewest[x] if fewest[x] < none else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(fewest_boxes(data[0], data[1], data[2:]))


main()

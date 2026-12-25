import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    depth = {}
    for i in range(n):
        x1, y1, x2, y2 = (int(v) for v in data[2 + 4 * i:6 + 4 * i])
        for a in range(x1, x2):
            for b in range(y1, y2):
                depth[(a, b)] = depth.get((a, b), 0) + 1
    print(sum(1 for d in depth.values() if d >= k), max(depth.values()))


main()

import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    best = None
    best_x = 0
    for x in range(1 << max(a).bit_length()):
        limit = sorted(v ^ x for v in a)[k - 1]
        if best is None or limit < best:
            best = limit
            best_x = x
    print(best, best_x)


main()

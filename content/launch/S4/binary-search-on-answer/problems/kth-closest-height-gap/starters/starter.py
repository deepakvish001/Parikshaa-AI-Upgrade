import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    h = [int(v) for v in data[2:2 + n]]
    # TODO: the k-th smallest gap |h[i] - h[j]| over all pairs i < j
    ans = 0
    print(ans)


main()

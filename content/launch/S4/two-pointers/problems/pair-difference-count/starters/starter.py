import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    h = [int(x) for x in data[2:2 + n]]
    ans = 0
    # TODO: count the pairs i < j with |h[i] - h[j]| = k
    print(ans)


main()

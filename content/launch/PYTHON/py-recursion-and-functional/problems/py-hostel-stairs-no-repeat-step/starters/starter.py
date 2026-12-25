import sys


def ways(n, last, sizes, memo):
    # TODO: your code here
    return 0


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, q = data[0], data[1]
    sizes = data[2:2 + k]
    memo = {}
    for n in data[2 + k:2 + k + q]:
        print(ways(n, 0, sizes, memo))


main()

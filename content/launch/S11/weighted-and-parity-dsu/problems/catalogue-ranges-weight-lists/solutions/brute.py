import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    ranges = [range(data[2 + 2 * i], data[3 + 2 * i] + 1) for i in range(n)]
    lists = list(itertools.product(*ranges))
    pos = 2 + 2 * n
    for _ in range(q):
        a, b, d = data[pos] - 1, data[pos + 1] - 1, data[pos + 2]
        pos += 3
        left = [w for w in lists if w[b] - w[a] == d]
        if left:
            lists = left
            print(len(lists) % 1000000007)
        else:
            print("NO")


import itertools
main()

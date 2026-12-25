import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    key = [0] + data[1:1 + n]
    left = [0] + data[1 + n::2]
    right = [0] + data[2 + n::2]
    below = [0] * (n + 1)
    for node in range(n, 0, -1):
        below[node] = key[node] + below[left[node]] + below[right[node]]
    print(*[key[i] + below[right[i]] for i in range(1, n + 1)])


main()

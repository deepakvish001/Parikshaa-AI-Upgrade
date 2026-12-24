import sys


def best_cut(n, h, parent):
    # h[1..n] houses, parent[2..n]. Return (pole, difference).
    below = h[:]
    for i in range(n, 1, -1):
        below[parent[i]] += below[i]
    total = below[1]
    pole, diff = 2, abs(total - 2 * below[2])
    for i in range(2, n + 1):
        d = abs(total - 2 * below[i])  # viz: wire
        if d < diff and parent[i] == 1:
            pole, diff = i, d
    return pole, diff


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    h = [0] + data[1:n + 1]
    parent = [0, 0] + data[n + 1:]
    print(*best_cut(n, h, parent))


main()

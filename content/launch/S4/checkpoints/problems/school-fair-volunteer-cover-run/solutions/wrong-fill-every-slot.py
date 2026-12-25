import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, need = data[0], data[1], data[2]
    count = [0] * (n + 1)
    for j in range(q):
        l, r, v = data[3 + 3 * j:6 + 3 * j]
        for slot in range(l, r + 1):
            count[slot] += v
    best = run = 0
    for slot in range(1, n + 1):
        if count[slot] >= need:
            run += 1
        else:
            run = 0
        best = max(best, run)
    print(best)


main()

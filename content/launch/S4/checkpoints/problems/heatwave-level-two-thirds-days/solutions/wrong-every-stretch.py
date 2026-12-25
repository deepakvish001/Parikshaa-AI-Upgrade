import sys


def main():
    import bisect

    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    t = data[2:]
    best = 0
    for i in range(n):
        seen = []
        for j in range(i, n):
            bisect.insort(seen, t[j])
            size = len(seen)
            if size >= k:
                need = (2 * size + 2) // 3
                best = max(best, seen[size - need])
    print(best)


main()

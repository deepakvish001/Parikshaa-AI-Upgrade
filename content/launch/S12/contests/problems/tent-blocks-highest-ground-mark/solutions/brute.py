import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w, q = data[:3]
    height = data[3:n + 3]
    levels = sorted(set(height), reverse=True)
    for i in range(q):
        l, r, k = data[n + 3 + 3 * i: n + 6 + 3 * i]
        if k * w > r - l + 1:
            print(-1)
            continue
        for mark in levels:
            run = tents = 0
            for p in range(l - 1, r):
                run = run + 1 if height[p] >= mark else 0
                if run == w:
                    tents += 1
                    run = 0
            if tents >= k:
                print(mark)
                break


main()

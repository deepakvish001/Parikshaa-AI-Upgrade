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
        first, last = 0, len(levels) - 1
        while first < last:
            mid = (first + last) // 2
            run = tents = 0
            for x in height[l - 1:r]:
                run = run + 1 if x >= levels[mid] else 0
                if run == w:
                    tents += 1
                    run = 0
            if tents >= k:
                last = mid
            else:
                first = mid + 1
        print(levels[first])


main()

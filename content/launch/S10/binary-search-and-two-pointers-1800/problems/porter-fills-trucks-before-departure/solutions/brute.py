import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    trucks = sorted((data[3 + 2 * i], data[2 + 2 * i]) for i in range(n))
    top = max(w for _, w in trucks)
    for x in range(1, top + 1):
        for mask in range(1 << n):
            clock, full, good = 0, 0, True
            for i in range(n):
                if mask >> i & 1:
                    d, w = trucks[i]
                    clock += (w + x - 1) // x
                    full += 1
                    if clock > d:
                        good = False
                        break
            if good and full >= k:
                print(x)
                return
    print(-1)


main()

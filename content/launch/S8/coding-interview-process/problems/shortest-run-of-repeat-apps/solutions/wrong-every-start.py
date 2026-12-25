import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    apps = data[2:]
    best = None
    for start in range(n):
        seen = {}
        noisy = 0
        for end in range(start, n):
            a = apps[end]
            seen[a] = seen.get(a, 0) + 1
            if seen[a] == 2:
                noisy += 1
            if noisy >= k:
                option = (end - start + 1, start + 1)
                if best is None or option < best:
                    best = option
                break
    if best is None:
        print(0, 0)
    else:
        print(best[1], best[0])


main()

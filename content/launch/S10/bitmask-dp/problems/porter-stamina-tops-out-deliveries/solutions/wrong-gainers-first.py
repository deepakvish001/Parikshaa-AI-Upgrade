import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, cap, now = data[:3]
    jobs = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    jobs.sort(key=lambda j: (0, j[0]) if j[1] >= j[0] else (1, -j[1]))
    done = 0
    for a, f in jobs:
        if now >= a:
            now = min(cap, now - a + f)
            done += 1
    print(done, now)


main()

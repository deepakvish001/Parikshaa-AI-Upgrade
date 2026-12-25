import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, cap, now = data[:3]
    jobs = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    done = 0
    while True:
        can = [(min(cap, now - a + f), i) for i, (a, f) in enumerate(jobs) if now >= a]
        if not can:
            break
        now, i = max(can)
        jobs.pop(i)
        done += 1
    print(done, now)


main()

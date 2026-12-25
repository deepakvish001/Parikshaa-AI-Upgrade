import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, cap, start = data[:3]
    jobs = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    best = [0, start]

    def go(used, count, now):
        if [count, now] > best:
            best[0], best[1] = count, now
        for i, (need, food) in enumerate(jobs):
            if i not in used and now >= need:
                used.add(i)
                go(used, count + 1, min(cap, now - need + food))
                used.remove(i)

    go(set(), 0, start)
    print(*best)


main()

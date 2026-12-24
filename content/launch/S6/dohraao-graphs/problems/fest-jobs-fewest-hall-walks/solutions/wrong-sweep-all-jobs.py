import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    hall = data[2:2 + n]
    before = [[] for _ in range(n)]
    for i in range(m):
        a, b = data[2 + n + 2 * i], data[3 + n + 2 * i]
        before[b - 1].append(a - 1)
    best = -1
    for first in (1, 2):
        done = [False] * n
        at, walks, total, idle = first, 0, 0, 0
        while total < n and idle < 2:
            moved = False
            for j in range(n):
                if not done[j] and hall[j] == at and all(done[x] for x in before[j]):
                    done[j] = True
                    total += 1
                    moved = True
            if moved:
                idle = 0
                continue
            idle += 1
            if total < n:
                at, walks = 3 - at, walks + 1
        if total == n and (best < 0 or walks < best):
            best = walks
    print(best)


main()

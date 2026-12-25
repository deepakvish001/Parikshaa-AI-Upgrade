import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    house = data[3:3 + n]
    need = [[] for _ in range(n)]
    for i in range(3 + n, len(data), 2):
        need[data[i + 1] - 1].append(data[i] - 1)
    best = None
    for first in range(1, k + 1):
        passed = [False] * n
        left, day, idle = n, 0, 0
        while left and idle < k:
            today = (first - 1 + day) % k + 1
            day += 1
            moved = False
            again = True
            while again:
                again = False
                for b in range(n):
                    if not passed[b] and house[b] == today and all(passed[a] for a in need[b]):
                        passed[b] = True
                        left -= 1
                        again = moved = True
            idle = 0 if moved else idle + 1
        if not left and (best is None or day < best[0]):
            best = (day, first)
    if best is None:
        print(-1)
    else:
        print(*best)


main()

import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n = data[0], data[1]
    free_at = [0] * (m + 1)
    now = 0
    for k in range(n):
        t, p, d = data[2 + 3 * k:5 + 3 * k]
        now = max(now, t, min(free_at[1:]))
        best = None
        for room in range(1, m + 1):
            if free_at[room] <= now and (best is None or abs(room - p) < abs(best - p)):
                best = room
        free_at[best] = now + d
        print(now, best)


main()

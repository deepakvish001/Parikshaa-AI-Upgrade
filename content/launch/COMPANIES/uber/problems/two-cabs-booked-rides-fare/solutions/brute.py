import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n = next(data)
    start = [(next(data), next(data)), (next(data), next(data))]
    rides = [tuple(next(data) for _ in range(7)) for _ in range(n)]

    def go(cab, used, x, y, time):
        best = 0
        if cab == 0:
            best = go(1, used, start[1][0], start[1][1], 0)
        for i in range(n):
            if i in used:
                continue
            px, py, dx, dy, ready, late, fare = rides[i]
            arrive = time + abs(x - px) + abs(y - py)
            if arrive > late:
                continue
            done = max(arrive, ready) + abs(px - dx) + abs(py - dy)
            used.add(i)
            best = max(best, fare + go(cab, used, dx, dy, done))
            used.remove(i)
        return best

    print(go(0, set(), start[0][0], start[0][1], 0))


main()

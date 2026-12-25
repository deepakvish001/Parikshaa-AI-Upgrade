import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    forts = [data[1 + 3 * i:4 + 3 * i] for i in range(n)]
    toll = data[1 + 3 * n:] + [0]
    if not sum(f[1] for f in forts) <= sum(f[0] for f in forts) <= sum(f[2] for f in forts):
        print(-1)
        return
    need = [0] * (n + 1)
    room = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        need[i] = need[i + 1] + forts[i][1] - forts[i][0]
        room[i] = room[i + 1] + forts[i][2] - forts[i][0]
    carried = coins = 0
    for i, (have, low, high) in enumerate(forts):
        small = max(carried + have - high, need[i + 1])
        large = min(carried + have - low, room[i + 1])
        carried = min(max(0, small), large)
        coins += abs(carried) * toll[i]
    print(coins)


main()

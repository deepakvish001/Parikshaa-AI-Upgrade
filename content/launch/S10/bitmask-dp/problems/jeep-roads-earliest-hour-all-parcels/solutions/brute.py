import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    jeeps = [(data[2 + 2 * j], data[3 + 2 * j]) for j in range(m)]
    parcels = data[2 + 2 * m :]
    if 0 in parcels:
        print(-1)
        return
    load = [0] * m
    best = [10**18]

    def place(i):
        if i == n:
            end = 0
            for j in range(m):
                if load[j]:
                    end = max(end, jeeps[j][1] + load[j] * jeeps[j][0])
            best[0] = min(best[0], end)
            return
        for j in range(m):
            if parcels[i] >> j & 1:
                load[j] += 1
                place(i + 1)
                load[j] -= 1

    place(0)
    print(best[0])


main()

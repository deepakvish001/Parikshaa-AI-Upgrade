import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    lots = sorted(zip(data[n + 1:], data[1:n + 1]))
    best = -1
    for mask in range(1 << n):
        load = [0, 0]
        good = True
        for i, (cut, need) in enumerate(lots):
            side = mask >> i & 1
            load[side] += need
            if load[side] > cut:
                good = False
                break
        if good and (best < 0 or max(load) < best):
            best = max(load)
    print(best)


main()

import sys


def rain_barrel(cap, use, r):
    water = 0
    spilled = 0
    for day, rain in enumerate(r):
        water += rain  # viz: day
        if water > cap:
            spilled += water - cap
            water = cap
        water = max(0, water - use)
    return spilled, water


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, cap, use = data[0], data[1], data[2]
    print(*rain_barrel(cap, use, data[3:3 + n]))


main()

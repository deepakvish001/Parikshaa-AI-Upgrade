import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    cap, use = data[1], data[2]
    water = spilled = 0
    for rain in data[3:]:
        for _ in range(rain):
            if water < cap:
                water += 1
            else:
                spilled += 1
        for _ in range(use):
            if water > 0:
                water -= 1
    print(spilled, water)


main()

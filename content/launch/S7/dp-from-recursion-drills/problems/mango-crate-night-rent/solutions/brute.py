import sys


def best(p, rent, fee, day, held):
    if day == len(p):
        return 0
    if held:
        keep = -rent + best(p, rent, fee, day + 1, True)
        sell = p[day] - rent - fee + best(p, rent, fee, day + 1, False)
        return max(keep, sell)
    wait = best(p, rent, fee, day + 1, False)
    buy = -p[day] + best(p, rent, fee, day + 1, True)
    return max(wait, buy)


data = list(map(int, sys.stdin.read().split()))
print(best(data[3:], data[1], data[2], 0, False))

import sys


def cheapest_drive(fee, k, m):
    n = len(fee)
    big = 10**12
    free = [0] + [big] * n
    used = [big] * (n + 1)
    for i in range(1, n + 1):
        if fee[i - 1] < 0:
            continue
        free[i] = min(free[max(0, i - k) : i]) + fee[i - 1]
        used[i] = min(min(used[max(0, i - k) : i]), min(free[max(0, i - m) : i])) + fee[i - 1]
    result = min(free[n], used[n])
    return -1 if result >= big else result


def main():
    data = sys.stdin.read().split()
    k, m = int(data[1]), int(data[2])
    print(cheapest_drive([int(x) for x in data[3:]], k, m))


main()

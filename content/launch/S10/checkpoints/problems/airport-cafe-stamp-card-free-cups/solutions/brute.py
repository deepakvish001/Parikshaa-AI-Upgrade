import sys


def main():
    data = sys.stdin.read().split()
    n, k, d = int(data[0]), int(data[1]), int(data[2])
    t = [int(v) for v in data[3:]]
    free, stamps, left, i = 0, 0, 0, 0
    for day in range(1, t[-1] + 1):
        while i < n and t[i] == day:
            if stamps == 0:
                stamps, left = 1, d
            elif stamps == k:
                free, stamps, left = free + 1, 0, 0
            else:
                stamps += 1
            i += 1
        if stamps:
            left -= 1
            if left == 0:
                stamps = 0
    print(free)


main()

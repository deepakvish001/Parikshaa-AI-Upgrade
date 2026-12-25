import sys


def main():
    data = sys.stdin.read().split()
    n, k, w = int(data[0]), int(data[1]), int(data[2])
    days = [int(x) for x in data[3:]]
    total = 0
    for d in range(1, max(days) + w + 1):
        inside = 0
        for x in days:
            if d - w + 1 <= x <= d:
                inside += 1
        if inside >= k:
            total += 1
    print(total)


main()

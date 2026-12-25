import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    slips = data[2:2 + n]
    full = {}
    masked = {}
    for slip in slips:
        full[slip] = full.get(slip, 0) + 1
        for i in range(k):
            key = slip[:i] + "?" + slip[i + 1:]
            masked[key] = masked.get(key, 0) + 1
    total = 0
    for slip in slips:
        for i in range(k):
            total += masked[slip[:i] + "?" + slip[i + 1:]] - full[slip]
    print(total // 2)


main()

import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[0])
    vats = [int(x) for x in data[2:]]
    total = 0
    for order in range(1, 1 << k):
        usable = [v for v in vats if v | order == order]
        if all(sum(v >> j & 1 for v in usable) >= 2 for j in range(k) if order >> j & 1):
            total += 1
    print(total)


main()

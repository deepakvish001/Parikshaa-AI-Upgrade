import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[0])
    vats = [int(x) for x in data[2:]]
    full = (1 << k) - 1
    total = 0
    for pick in range(1, 1 << len(vats)):
        some, every = 0, full
        for i, v in enumerate(vats):
            if pick >> i & 1:
                some |= v
                every &= v
        if some == full and every == 0:
            total += 1
    print(total % 1000000007)


main()

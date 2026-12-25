import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k, setup = data[:3]
    price = data[3:k + 4]
    gas = data[k + 4:]
    total, have, size = 0, 0, 0
    for i, now in enumerate(gas):
        fresh = setup + price[bin(now).count("1")]
        more = price[bin(have | now).count("1")] * (size + 1) - price[bin(have).count("1")] * size
        if i > 0 and more <= fresh:
            total += more
            have |= now
            size += 1
        else:
            total += fresh
            have, size = now, 1
    print(total)


main()

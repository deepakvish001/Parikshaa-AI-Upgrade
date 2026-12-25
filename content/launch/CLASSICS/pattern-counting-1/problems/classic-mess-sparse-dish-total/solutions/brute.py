import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    p, q = data[1], data[2]
    pairs = [(data[i], data[i + 1]) for i in range(3, 3 + 2 * (p + q), 2)]
    total = 0
    for dish, count in pairs[:p]:
        for other, gain in pairs[p:]:
            if dish == other:
                total += count * gain
    print(total)


main()

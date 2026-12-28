import sys


def count_knobs(sizes, has_bias, bits, n):
    layers, work, used = [], 0, 0
    for k in range(1, len(sizes)):
        knobs = 0
        for i in range(sizes[k - 1]):
            for j in range(sizes[k]):
                knobs += 1
                for row in range(n):
                    work += 1
        if has_bias[k - 1]:
            for j in range(sizes[k]):
                knobs += 1
        layers.append(knobs)
    total = 0
    for knobs in layers:
        for _ in range(knobs):
            total += 1
            used += bits
    room = 0
    while room * 8 < used:
        room += 1
    return layers, total, room, work


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        count, bits, n = data[at:at + 3]
        at += 3
        sizes = data[at:at + count + 1]
        at += count + 1
        has_bias = data[at:at + count]
        at += count
        layers, total, room, work = count_knobs(sizes, has_bias, bits, n)
        print(*layers)
        print(total, room, work)


main()

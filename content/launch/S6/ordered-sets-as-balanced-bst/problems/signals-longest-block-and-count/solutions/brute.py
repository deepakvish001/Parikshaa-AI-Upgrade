import sys


def main():
    data = sys.stdin.read().split()
    length, q = int(data[0]), int(data[1])
    signals = {0, length}
    for i in range(q):
        op, x = data[2 + 2 * i], int(data[3 + 2 * i])
        if op == "add":
            signals.add(x)
        else:
            signals.remove(x)
        order = sorted(signals)
        blocks = [b - a for a, b in zip(order, order[1:])]
        print(max(blocks), blocks.count(max(blocks)))


main()

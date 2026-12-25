import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, places, pawns = data[0], data[1], data[2:]
    seconds = 0
    while True:
        gates = [i for i in range(n - 1) if pawns[i] < places and pawns[i + 1] > 0]
        if not gates:
            break
        for i in gates:
            pawns[i] += 1
            pawns[i + 1] -= 1
        seconds += 1
    print(seconds)


main()

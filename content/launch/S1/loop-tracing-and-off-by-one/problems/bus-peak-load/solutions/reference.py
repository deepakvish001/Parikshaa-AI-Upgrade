import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                        # viz: read
    on_board = 0
    best = 0                                # the bus starts empty
    for i in range(1, n + 1):
        a = int(data[2 * i - 1])
        b = int(data[2 * i])
        on_board = on_board - a             # viz: off
        on_board = on_board + b             # viz: on
        if on_board > best:                 # check only after the boarding
            best = on_board                 # viz: best
    print(best)                             # viz: show


main()

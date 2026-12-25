import sys


def main():
    data = iter(sys.stdin.read().split())
    board = []
    for _ in range(int(next(data))):
        t = int(next(data))
        if t == 1:
            f, r = int(next(data)), int(next(data))
            board.append([f, r])
        elif t == 2:
            d, e = int(next(data)), int(next(data))
            for card in board:
                card[0] += e
                card[1] += d
        else:
            h = int(next(data))
            best = -1
            for f, r in board:
                cost = f + r * h
                if best < 0 or cost < best:
                    best = cost
            print(best)


main()

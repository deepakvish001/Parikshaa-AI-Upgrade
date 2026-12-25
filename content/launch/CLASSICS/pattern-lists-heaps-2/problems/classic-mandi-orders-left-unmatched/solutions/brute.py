import sys


def main():
    data = sys.stdin.read().split()
    waiting = []
    for i in range(int(data[0])):
        side, price, left = data[1 + 3 * i], int(data[2 + 3 * i]), int(data[3 + 3 * i])
        while left > 0:
            found = None
            for order in waiting:
                if order[0] == side or order[2] == 0:
                    continue
                fits = order[1] <= price if side == "B" else order[1] >= price
                if not fits:
                    continue
                if found is None or (order[1] < found[1] if side == "B" else order[1] > found[1]):
                    found = order
            if found is None:
                break
            traded = min(left, found[2])
            left -= traded
            found[2] -= traded
        waiting.append([side, price, left])
    print(sum(order[2] for order in waiting))


main()

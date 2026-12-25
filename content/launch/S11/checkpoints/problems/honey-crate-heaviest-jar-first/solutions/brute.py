import sys


def main():
    data = sys.stdin.read().split()
    shelf = []
    for i in range(int(data[0])):
        kind, x = int(data[2 * i + 1]), int(data[2 * i + 2])
        if kind == 1:
            shelf.append(x)
        elif kind == 2:
            shelf.remove(x)
        else:
            free, taken = x, 0
            for w in sorted(shelf, reverse=True):
                if w <= free:
                    free -= w
                    taken += 1
            print(taken, free)


main()

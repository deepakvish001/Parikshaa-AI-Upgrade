import sys
import itertools


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rules = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    found = False
    for order in itertools.permutations(range(1, n + 1)):
        place = [0] * (n + 1)
        for i, task in enumerate(order):
            place[task] = i
        for a, b in rules:
            if place[a] > place[b]:
                break
        else:
            print(*order)
            found = True
    if not found:
        print("NONE")


main()

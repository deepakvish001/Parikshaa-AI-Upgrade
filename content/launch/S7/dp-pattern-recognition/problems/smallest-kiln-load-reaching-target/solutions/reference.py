import sys


def smallest_load(weight, w):
    total = sum(weight)
    can = [0] * (total + 1)
    can[0] = 1
    for x in weight:
        old = can[:total + 1 - x]
        can[x:] = [a | b for a, b in zip(can[x:], old)]  # viz: add
    for s in range(w, total + 1):
        if can[s]:
            return s
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(smallest_load(data[2:], data[1]))


main()

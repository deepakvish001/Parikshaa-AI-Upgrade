import sys


def count_shelves(m, cards):
    # Return the number of safe non-empty shelves.
    size = 1 << m
    once = [0] * size
    twice = [0] * size
    for card in cards:
        twice[card] |= once[card]
        once[card] = card  # viz: card

    def merge(low, high):
        a, b = once[low], once[high]
        twice[high] = list(map(or_, map(or_, twice[low], twice[high]), map(and_, a, b)))
        once[high] = list(map(or_, a, b))

    for bit in range(m):
        step = 1 << bit  # viz: bit
        if step * step < size:
            for start in range(step):
                merge(slice(start, size, 2 * step), slice(start + step, size, 2 * step))
        else:
            for start in range(0, size, 2 * step):
                merge(slice(start, start + step), slice(start + step, start + 2 * step))
    return sum(map(eq, twice, range(size))) - 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_shelves(data[1], data[2:]))


from operator import and_, eq, or_

main()

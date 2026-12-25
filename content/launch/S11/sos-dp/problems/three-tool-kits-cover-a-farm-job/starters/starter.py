from operator import add


def spread(values, m):
    size = 1 << m
    for b in range(m):
        step = 1 << b
        if step * step < size:
            parts = [(slice(t, size, 2 * step), slice(t + step, size, 2 * step)) for t in range(step)]
        else:
            parts = [(slice(t, t + step), slice(t + step, t + 2 * step)) for t in range(0, size, 2 * step)]
        for low, high in parts:
            values[high] = list(map(add, values[high], values[low]))  # viz: add


def count_trios(m, a, r):
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


main()

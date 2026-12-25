M = 998244353


def path(base, length):
    free, used = base, []
    for _ in range(length):
        size = max(len(free), len(used))
        both = [(a + b) % M for a, b in zip(free + [0] * (size - len(free)), used + [0] * (size - len(used)))]
        free, used = both, [0] + free  # viz: edge
    size = max(len(free), len(used))
    return [(a + b) % M for a, b in zip(free + [0] * (size - len(free)), used + [0] * (size - len(used)))]


def count_assignments(n, bans):
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()

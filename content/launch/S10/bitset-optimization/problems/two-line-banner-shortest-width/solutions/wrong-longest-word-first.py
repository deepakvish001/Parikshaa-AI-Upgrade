import sys


def narrowest_banner(lengths):
    one, two = 0, 0
    for x in sorted(lengths, reverse=True):
        if one <= two:
            one += x + 1
        else:
            two += x + 1
    return max(one, two) - 1
    total = sum(lengths) + len(lengths)
    groups = {}
    for x in lengths:
        groups[x + 1] = groups.get(x + 1, 0) + 1
    half = total // 2
    mask = (1 << (half + 1)) - 1
    reach = 1
    for i, (value, count) in enumerate(groups.items()):
        size = 1
        while count > 0:
            take = min(size, count)
            reach = (reach | (reach << (take * value))) & mask  # viz: pack
            count -= take
            size *= 2
    return total - (reach.bit_length() - 1) - 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(narrowest_banner(data[1:1 + data[0]]))


main()

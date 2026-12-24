import sys


def common(a, b, c):
    size = 0
    for x, y, z in zip(a, b, c):
        if x != y or y != z:
            break
        size += 1
    return size


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    drivers = data[2:2 + n]
    conductors = data[2 + n:]
    memo = {}

    def best(i, free):
        if i == len(drivers):
            return 0
        if (i, free) in memo:
            return memo[(i, free)]
        top = best(i + 1, free)
        left = [j for j in range(len(conductors)) if free >> j & 1]
        for a in range(len(left)):
            for b in range(a + 1, len(left)):
                x, y = left[a], left[b]
                score = common(drivers[i], conductors[x], conductors[y])
                if score:
                    top = max(top, score + best(i + 1, free & ~(1 << x) & ~(1 << y)))
        memo[(i, free)] = top
        return top

    print(best(0, (1 << len(conductors)) - 1))


main()

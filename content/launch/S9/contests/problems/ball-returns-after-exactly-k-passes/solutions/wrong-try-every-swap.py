import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    p = [int(x) - 1 for x in data[2:]]

    def search(left):
        if left == 0:
            at, steps = p[0], 1
            while at != 0:
                at = p[at]
                steps += 1
            return steps == k
        for x in range(n):
            for y in range(x + 1, n):
                p[x], p[y] = p[y], p[x]
                found = search(left - 1)
                p[x], p[y] = p[y], p[x]
                if found:
                    return True
        return False

    swaps = 0
    while not search(swaps):
        swaps += 1
    print(swaps)


main()

import sys


def count_pairs(boxes):
    seen = {}
    sums = [0, 0, 0]
    for box in boxes:
        a, b, c = sorted(box)
        for key in ((a,), (b,), (c,), (a, b), (a, c), (b, c), (a, b, c)):
            before = seen.get(key, 0)
            sums[len(key) - 1] += before
            seen[key] = before + 1
        total = sums[0] - 2 * sums[1] + 3 * sums[2]  # viz: box
    return sums[0] - 2 * sums[1] + 3 * sums[2]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_pairs([data[1 + 3 * i : 4 + 3 * i] for i in range(data[0])]))


main()

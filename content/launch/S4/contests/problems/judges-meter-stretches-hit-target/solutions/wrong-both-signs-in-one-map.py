import sys


def count_stretches(a, target):
    # Return how many stretches leave the meter at target.
    seen = [{0: 1}, {}]
    q = 0
    total = 0
    for r, v in enumerate(a, 1):
        q = v - q
        same = seen[r % 2]
        other = seen[1 - r % 2]
        total += seen[0].get(q - target, 0)
        if target - q != q - target:
            total += seen[0].get(target - q, 0)
        seen[0][q] = seen[0].get(q, 0) + 1
    return total


def main():
    data = sys.stdin.read().split()
    n, target = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    print(count_stretches(a, target))


main()

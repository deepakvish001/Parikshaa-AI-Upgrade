import sys
import itertools


def main():
    data = sys.stdin.read().split()
    target = int(data[1])
    score = [int(x) for x in data[2:]]
    best = None
    for group in itertools.combinations(score, 3):
        total = sum(group)
        key = (abs(total - target), total)
        if best is None or key < best:
            best = key
    print(best[1])


main()

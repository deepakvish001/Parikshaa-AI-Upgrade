import sys
from itertools import combinations


def fewest(n, k, pairs):
    number = {pair: i for i, pair in enumerate(combinations(range(1, n + 1), 2))}
    start = sum(1 << number[min(p), max(p)] for p in pairs)
    tricks = [sum(1 << number[p] for p in combinations(stage, 2))
              for stage in combinations(range(1, n + 1), k)]
    seen = {start}
    todo = [start]
    for state in todo:
        for trick in tricks:
            if state ^ trick not in seen:
                seen.add(state ^ trick)
                todo.append(state ^ trick)
    return min(bin(state).count("1") for state in seen)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, k, m = data[at:at + 3]
        at += 3
        pairs = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(m)]
        at += 2 * m
        print(fewest(n, k, pairs))


main()

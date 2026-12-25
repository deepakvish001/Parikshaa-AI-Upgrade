import sys


def swap_beats(n, p):
    # p[i] is the rocket on stand i (1-based). Return a list of beats, each a list of pairs.
    seen = [False] * (n + 1)
    first, second = [], []
    for start in range(1, n + 1):
        loop = []
        at = start
        while not seen[at]:
            seen[at] = True
            loop.append(at)  # viz: walk
            at = p[at]
        size = len(loop)
        for j in range(1, (size + 1) // 2):
            first.append((loop[j], loop[size - j]))  # viz: first
        for j in range(size):
            other = (1 - j) % size
            if j < other:
                second.append((loop[j], loop[other]))  # viz: second
    if not first and len(second) > 1:
        return [second[:1], second[1:]]
    return [beat for beat in (first, second) if beat]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    beats = swap_beats(n, [0] + data[1:])
    print(len(beats))
    for beat in beats:
        print(len(beat))
        for i, j in beat:
            print(i, j)


main()

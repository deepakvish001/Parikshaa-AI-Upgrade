import sys


def swap_beats(n, p):
    # p[i] is the rocket on stand i (1-based). Return a list of beats, each a list of pairs.
    row = p[:]
    where = [0] * (n + 1)
    for i in range(1, n + 1):
        where[row[i]] = i
    beats = []
    while any(row[i] != i for i in range(1, n + 1)) and len(beats) < 8:
        used = [False] * (n + 1)
        beat = []
        for i in range(1, n + 1):
            j = where[i]
            if i != j and not used[i] and not used[j]:
                used[i] = used[j] = True
                beat.append((i, j))
        for i, j in beat:
            row[i], row[j] = row[j], row[i]
            where[row[i]] = i
            where[row[j]] = j
        beats.append(beat)
    return beats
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

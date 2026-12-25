import sys
import itertools


def canon(state, n):
    # a relabelled copy: keepers sorted by what they know and who knows it, refined three times
    heard = [sum(state[j] >> i & 1 for j in range(n)) for i in range(n)]
    colour = [(bin(state[i]).count('1'), heard[i]) for i in range(n)]
    for _ in range(3):
        colour = [hash((colour[i],
                        tuple(sorted(colour[j] for j in range(n) if state[i] >> j & 1)),
                        tuple(sorted(colour[j] for j in range(n) if state[j] >> i & 1)))) for i in range(n)]
        rank = {c: r for r, c in enumerate(sorted(set(colour)))}
        colour = [rank[c] for c in colour]
    old = sorted(range(n), key=lambda i: (colour[i], i))
    where = [0] * n
    for a, i in enumerate(old):
        where[i] = a
    return tuple(sum(1 << where[j] for j in range(n) if state[i] >> j & 1) for i in old)


def search(n, k):
    if n == 1:
        return []
    full = (1 << n) - 1
    start = tuple(1 << i for i in range(n))
    seen = {start}
    layer = [(start, [])]
    combos = list(itertools.combinations(range(n), min(k, n)))
    while True:
        later = []
        for state, calls in layer:
            for c in combos:
                union = 0
                for i in c:
                    union |= state[i]
                new = list(state)
                for i in c:
                    new[i] = union
                if all(x == full for x in new):
                    return calls + [list(c)]
                # names of the keepers are kept in the calls, so only skip a shape already seen
                shape = canon(new, n)
                if shape not in seen:
                    seen.add(shape)
                    later.append((tuple(new), calls + [list(c)]))
        layer = later


def main():
    data = list(map(int, sys.stdin.read().split()))
    memo = {}
    for case in range(data[0]):
        n, k = data[1 + 2 * case], data[2 + 2 * case]
        key = (n, min(n, k))
        if key not in memo:
            memo[key] = search(n, k)
        calls = memo[key]
        print(len(calls))
        for c in calls:
            print(len(c), *[i + 1 for i in c])


main()

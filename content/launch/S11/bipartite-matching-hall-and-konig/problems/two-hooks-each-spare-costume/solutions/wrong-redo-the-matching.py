import sys


def fits(people, banned):
    owner = {}

    def give(i, seen):
        for c in people[i]:
            if c == banned or c in seen:
                continue
            seen.add(c)
            if c not in owner or give(owner[c], seen):
                owner[c] = i
                return True
        return False

    return all(give(i, set()) for i in range(len(people)))


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    sys.setrecursionlimit(10000)
    taken = []
    for i in range(m):
        pair = (d[2 + 2 * i], d[3 + 2 * i])
        ok = fits(taken + [pair], 0)
        if ok:
            taken.append(pair)
        print(int(ok), sum(1 for c in range(1, n + 1) if fits(taken, c)))


main()

import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cap = [int(x) for x in data[2:2 + n]]
    rest = [int(x) for x in data[2 + n:]]
    places = []
    for i in range(n):
        places += [i] * min(cap[i], m)
    owner = [-1] * len(places)
    fits = []
    for j in range(m):
        l, r = rest[2 * j] - 1, rest[2 * j + 1] - 1
        fits.append([s for s, i in enumerate(places) if (i - l) % n <= (r - l) % n])

    def place(j, seen):
        for s in fits[j]:
            if s not in seen:
                seen.add(s)
                if owner[s] < 0 or place(owner[s], seen):
                    owner[s] = j
                    return True
        return False

    sys.setrecursionlimit(10000)
    print(sum(place(j, set()) for j in range(m)))


main()

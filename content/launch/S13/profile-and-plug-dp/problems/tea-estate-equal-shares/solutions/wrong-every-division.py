import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    estate = data[3:3 + n]
    rest = iter(map(int, data[3 + n:]))
    fences = []
    for i in range(n):
        for j in range(m - 1):
            fences.append((next(rest), (i, j), (i, j + 1)))
    for i in range(n - 1):
        for j in range(m):
            fences.append((next(rest), (i, j), (i + 1, j)))
    beds = [(i, j) for i in range(n) for j in range(m) if estate[i][j] == "."]
    share = {}
    best = [-1]

    def shapes(start):
        found = {frozenset([start])}
        for _ in range(k - 1):
            bigger = set()
            for shape in found:
                for i, j in shape:
                    for bed in ((i, j + 1), (i, j - 1), (i + 1, j), (i - 1, j)):
                        if bed in free and bed not in shape and bed not in share:
                            bigger.add(shape | {bed})
            found = bigger
        return found

    free = set(beds)

    def go(number):
        left = [b for b in beds if b not in share]
        if not left:
            price = sum(p for p, a, b in fences if a in share and b in share and share[a] != share[b])
            if best[0] < 0 or price < best[0]:
                best[0] = price
            return
        for shape in shapes(left[0]):
            for b in shape:
                share[b] = number
            go(number + 1)
            for b in shape:
                del share[b]

    if len(beds) % k == 0:
        go(0)
    print(best[0])


main()

import sys


def deal_houses(house, late, k):
    left = {}
    for h, l in zip(house, late):
        rows, bad = left.get(h, (0, 0))
        left[h] = (rows + 1, bad + l)
    piles = [[] for _ in range(k)]
    while left:
        pick = None
        for h, (rows, bad) in left.items():
            if pick is None:
                pick = h
                continue
            r2, b2 = left[pick]
            if rows > r2 or (rows == r2 and (bad > b2 or (bad == b2 and h < pick))):
                pick = h
        del left[pick]
        mine = [i for i in range(len(house)) if house[i] == pick]
        best = 0
        for j in range(1, k):
            a, b = len(piles[j]), len(piles[best])
            if a < b or (a == b and sum(late[i] for i in piles[j]) < sum(late[i] for i in piles[best])):
                best = j
        piles[best] += mine
    where = [0] * len(house)
    for j, p in enumerate(piles):
        for i in p:
            where[i] = j
    return where, [len(p) for p in piles], [sum(late[i] for i in p) for p in piles]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, k = data[at], data[at + 1]
        at += 2
        house = data[at:at + n]
        late = data[at + n:at + 2 * n]
        at += 2 * n
        for row in deal_houses(house, late, k):
            print(*row)


main()

import sys
import numpy as np


def deal_houses(house, late, k):
    # looks at every pile again for each house
    rows = {}
    bad = {}
    for h, b in zip(house.tolist(), late.tolist()):
        rows[h] = rows.get(h, 0) + 1
        bad[h] = bad.get(h, 0) + b
    pile_rows = [0] * k
    pile_late = [0] * k
    where = {}
    for h in sorted(rows, key=lambda h: (-rows[h], -bad[h], h)):
        best = 0
        for j in range(1, k):
            if pile_rows[j] < pile_rows[best]:
                best = j
            elif pile_rows[j] == pile_rows[best] and pile_late[j] < pile_late[best]:
                best = j
        where[h] = best
        pile_rows[best] += rows[h]
        pile_late[best] += bad[h]
    return np.array([where[h] for h in house.tolist()]), np.array(pile_rows), np.array(pile_late)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        house = data[at:at + n].copy()
        late = data[at + n:at + 2 * n].copy()
        at += 2 * n
        for row in deal_houses(house, late, k):
            print(" ".join(str(int(x)) for x in row))


main()

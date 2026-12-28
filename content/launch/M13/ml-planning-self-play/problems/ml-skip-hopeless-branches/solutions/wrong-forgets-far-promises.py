import sys
import numpy as np


def careful_search(cells, start, m, greedy):
    R, C = cells.shape
    toffee = cells.ravel().tolist()
    around = []
    for i in range(R * C):
        r, c = divmod(i, C)
        near = [(r - 1, c), (r, c + 1), (r + 1, c), (r, c - 1)]
        near = [a * C + b for a, b in near if 0 <= a < R and 0 <= b < C]
        if greedy:
            near.sort(key=lambda j: -toffee[j])
        around.append(near)
    used = [False] * (R * C)
    looked = 0

    def visit(i, left, lead, kabir, low, high):
        nonlocal looked
        ways = [j for j in around[i] if not used[j]] if left else []
        if not ways:
            looked += 1
            return lead
        best = None
        for j in ways:
            used[j] = True
            gain = toffee[j] if kabir else -toffee[j]
            v = visit(j, left - 1, lead + gain, not kabir, low if kabir else -10 ** 9, 10 ** 9 if kabir else high)
            used[j] = False
            if kabir:
                best = v if best is None else max(best, v)
                low = max(low, v)
            else:
                best = v if best is None else min(best, v)
                high = min(high, v)
            if low >= high:
                break
        return best

    first = int(start[0]) * C + int(start[1])
    used[first] = True
    lead = visit(first, m, 0, True, -10 ** 9, 10 ** 9)
    return lead, looked


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        R, C, m, greedy, r, c = (int(x) for x in data[at:at + 6])
        at += 6
        cells = np.array(data[at:at + R * C], dtype=np.int64).reshape(R, C)
        at += R * C
        lead, looked = careful_search(cells, (r, c), m, greedy)
        print(int(lead), int(looked))


main()

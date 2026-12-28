import sys
import numpy as np


def remember(tokens, link, moments, budget, head, shrink):
    tokens, link = tokens.tolist(), link.tolist()
    n = len(tokens)
    upto = [0]
    for x in tokens:
        upto.append(upto[-1] + x)
    last = [0] * n
    for i, call in enumerate(link):
        if call >= 0:
            last[call] = i
    allowed, far = [False] * (n + 1), 0
    for p in range(1, n + 1):
        allowed[p] = far < p
        if p < n:
            far = max(far, last[p])
    rows = []
    for m in moments.tolist():
        row = (-1, 0, 0)
        for p in range(1, m):
            if not allowed[p]:
                continue
            note = 0
            if p > 1:
                note = head + (upto[p] - upto[1] + shrink - 1) // shrink
            size = tokens[0] + note + upto[m] - upto[p]
            if size <= budget:
                row = (p, note, size)
                break
        rows.append(row)
    return np.array(rows)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, q, budget, head, shrink = [int(x) for x in data[at:at + 5]]
        at += 5
        tokens = data[at:at + n]
        link = data[at + n:at + 2 * n]
        moments = data[at + 2 * n:at + 2 * n + q]
        at += 2 * n + q
        for row in remember(tokens, link, moments, budget, head, shrink):
            print("%d %d %d" % tuple(row))


main()

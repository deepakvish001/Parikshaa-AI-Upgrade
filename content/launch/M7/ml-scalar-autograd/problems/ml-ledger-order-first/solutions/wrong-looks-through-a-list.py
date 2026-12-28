import sys
import numpy as np


class Entry:
    def __init__(self, value, parents=(), push=None):
        self.value = float(value)
        self.slope = 0.0
        self.parents = parents
        self.push = push


def ledger_order(root):
    order, seen, todo = [], [], [(root, False)]
    while todo:
        entry, ready = todo.pop()
        if ready:
            order.append(entry)
        elif entry not in seen:
            seen.append(entry)
            todo.append((entry, True))
            for p in reversed(entry.parents):
                todo.append((p, False))
    return order


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, r = map(int, rows[at].split())
        entries, number = [], {}
        for k in range(n):
            parents = tuple(entries[int(x)] for x in rows[at + 1 + k].split()[1:])
            entries.append(Entry(0.0, parents))
            number[entries[-1]] = k
        at += n + 1
        order = np.array([number[e] for e in ledger_order(entries[r])], dtype=np.int64)
        print(len(order))
        print(" ".join(map(str, order.tolist())))


main()

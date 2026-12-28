import sys
import numpy as np


def level_rows(label, key, draw):
    names, code, size = np.unique(label, return_inverse=True, return_counts=True)
    start = np.cumsum(size) - size
    by_key = np.lexsort((key, code))
    rank = np.arange(len(label)) - start[code[by_key]]
    kept = np.sort(by_key[rank < size.min()])
    by_row = np.argsort(code, kind="stable")
    who = np.repeat(np.arange(len(names)), size.max() - size)
    need = size.max() - size
    again = np.arange(len(who)) - (np.cumsum(need) - need)[who]
    copies = by_row[start[who] + draw[again] * size[who] // 10000]
    return kept, copies


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        w = int(data[at + 1 + 2 * n])
        label, key = data[at + 1:at + 1 + n], data[at + 1 + n:at + 1 + 2 * n]
        at += 2 + 2 * n
        draw = data[at:at + w]
        at += w
        for rows in level_rows(label, key, draw):
            print(" ".join(map(str, [len(rows)] + rows.tolist())))


main()

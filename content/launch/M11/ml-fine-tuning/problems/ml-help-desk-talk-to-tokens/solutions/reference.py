import sys
import numpy as np

START, END = 0, 4
MARK = {"system": 1, "customer": 2, "agent": 3}


def talk_row(turns, default, open_answer):
    full = list(turns)
    if not full or full[0][0] != "system":
        full.insert(0, ("system", default))
    if open_answer:
        full.append(("agent", np.array([], dtype=np.int64)))
    parts = [[START]]
    before = None
    for role, ids in full:
        if role != before:
            if before is not None:
                parts.append([END])
            parts.append([MARK[role]])
        parts.append(ids)
        before = role
    if not open_answer:
        parts.append([END])
    return np.concatenate(parts).astype(np.int64)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, open_answer, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        default = np.array(data[at:at + k], dtype=np.int64)
        at += k
        turns = []
        for _ in range(m):
            role, k = data[at], int(data[at + 1])
            at += 2
            turns.append((role, np.array(data[at:at + k], dtype=np.int64)))
            at += k
        print(" ".join(str(int(x)) for x in talk_row(turns, default, open_answer)))


main()

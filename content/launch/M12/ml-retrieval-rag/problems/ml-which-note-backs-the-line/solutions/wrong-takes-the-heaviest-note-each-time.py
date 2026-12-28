import sys
import numpy as np


def all_sets(m):
    masks = np.arange(1 << m)
    table = (masks[:, None] >> np.arange(m - 1, -1, -1)) & 1
    order = np.lexsort((-masks, table.sum(axis=1)))
    return table[order].astype(np.float32)


def check_answer(weights, notes, lines, cites, need):
    m = len(notes)
    sets = all_sets(m)
    result, useful, total_cites = [], 0, 0
    for line, cited in zip(lines, cites):
        words = np.unique(line)
        w = weights[words]
        has = notes[:, words]
        bar = need * int(w.sum())

        def backs(chosen):
            return 100 * ((chosen @ has.astype(np.float32) > 0) @ w) >= bar

        ok = np.flatnonzero(backs(sets))
        ids, left = [], w.copy()
        while 100 * int(w.sum() - left.sum()) < bar:
            gain = has @ left
            if gain.max() == 0:
                break
            ids.append(int(gain.argmax()))
            left = np.where(has[ids[-1]], 0, left)
        ids = sorted(ids) if len(ok) else None
        c = len(cited)
        together = np.zeros((1, m), dtype=np.float32)
        together[0, cited] = 1
        alone = np.zeros((c, m), dtype=np.float32)
        alone[np.arange(c), cited] = 1
        backed = bool(backs(together)[0])
        total_cites += c
        if backed and c:
            useful += int((backs(alone) | ~backs(together - alone)).sum())
        result.append((int(backed), ids))
    precision = useful / total_cites if total_cites else 0.0
    return result, precision, sum(b for b, _ in result) / len(result)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1

    def take(size):
        nonlocal at
        at += size
        return data[at - size:at]

    for _ in range(int(data[0])):
        v, m, r, need = (int(x) for x in take(4))
        weights = take(v)
        notes = np.zeros((m, v), dtype=bool)
        for i in range(m):
            notes[i, take(int(take(1)[0]))] = True
        lines, cites = [], []
        for _ in range(r):
            lines.append(take(int(take(1)[0])))
            cites.append(take(int(take(1)[0])))
        result, precision, recall = check_answer(weights, notes, lines, cites, need)
        for ok, ids in result:
            if ids is None:
                print(ok, -1)
            else:
                print(ok, len(ids), *ids)
        print("%.6f %.6f" % (precision, recall))


main()

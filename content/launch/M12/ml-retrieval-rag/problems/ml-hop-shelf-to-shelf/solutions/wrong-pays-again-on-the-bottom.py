import sys
import heapq
import numpy as np


def hop_search(notes, floors, start, queries, k, ef):
    answers = []
    for query in queries:
        known = {}

        def measure(ids):
            fresh = [i for i in ids if i not in known]
            if fresh:
                step = notes[fresh] - query
                known.update(zip(fresh, (step * step).sum(axis=1).tolist()))
            return [(known[i], i) for i in ids]

        here = measure([start])[0]
        for links in floors[:-1]:
            while True:
                best = min(measure(links[here[1]].tolist()), default=here)
                if best >= here:
                    break
                here = best
        upstairs = len(known) - 1
        known = {here[1]: here[0]}
        seen = {here[1]}
        to_open = [here]
        kept = [(-here[0], -here[1])]
        while to_open:
            far, i = heapq.heappop(to_open)
            if (-far, -i) < kept[0]:
                break
            new = [j for j in floors[-1][i].tolist() if j not in seen]
            seen.update(new)
            for far, j in measure(new):
                if len(kept) == ef and (-far, -j) < kept[0]:
                    continue
                heapq.heappush(to_open, (far, j))
                heapq.heappush(kept, (-far, -j))
                if len(kept) > ef:
                    heapq.heappop(kept)
        answers.append((len(known) + upstairs, [-j for _, j in sorted(kept, reverse=True)[:k]]))
    return answers


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, h, q, k, ef, start = (int(x) for x in data[at:at + 7])
        at += 7
        notes = data[at:at + n * d].reshape(n, d)
        at += n * d
        floors = []
        for _ in range(h):
            e = int(data[at])
            pairs = data[at + 1:at + 1 + 2 * e].reshape(e, 2)
            at += 1 + 2 * e
            a = np.concatenate((pairs[:, 0], pairs[:, 1]))
            b = np.concatenate((pairs[:, 1], pairs[:, 0]))
            order = np.lexsort((b, a))
            ends = np.cumsum(np.bincount(a, minlength=n))[:-1]
            floors.append(np.split(b[order], ends))
        queries = data[at:at + q * d].reshape(q, d)
        at += q * d
        for bill, ids in hop_search(notes, floors, start, queries, k, ef):
            print(bill, *ids)


main()

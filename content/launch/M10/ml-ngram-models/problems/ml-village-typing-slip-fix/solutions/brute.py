import sys
from functools import lru_cache
from itertools import product


@lru_cache(maxsize=None)
def far_apart(x, y):
    if not x or not y:
        return len(x) + len(y)
    best = min(far_apart(x[:-1], y) + 1, far_apart(x, y[:-1]) + 1, far_apart(x[:-1], y[:-1]) + (x[-1] != y[-1]))
    if len(x) > 1 and len(y) > 1 and x[-1] == y[-2] and x[-2] == y[-1]:
        best = min(best, far_apart(x[:-2], y[:-2]) + 1)
    return best


def fix_route(vocab, step, typed, slip, far):
    V = len(vocab)
    options = []
    for x in typed:
        d = [far_apart(x, y) for y in vocab]
        limit = max(far, min(d))
        options.append([(b, slip * d[b]) for b in range(V) if d[b] <= limit])
    best = None
    for route in product(*options):
        cost, last = 0, V
        for b, extra in route:
            cost += step[last][b] + extra
            last = b
        cost += step[last][V]
        ids = [b for b, _ in route]
        if best is None or (cost, ids) < best:
            best = (cost, ids)
    return best[1], best[0]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, n, slip, far = [int(x) for x in data[at:at + 4]]
        at += 4
        vocab = data[at:at + V]
        at += V
        step = []
        for _ in range(V + 1):
            step.append([int(x) for x in data[at:at + V + 1]])
            at += V + 1
        typed = data[at:at + n]
        at += n
        ids, cost = fix_route(vocab, step, typed, slip, far)
        print(cost)
        print(" ".join(vocab[b] for b in ids))


main()

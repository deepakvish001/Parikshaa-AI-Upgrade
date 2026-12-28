import sys
import numpy as np


def release_gate(old, new, tags, alpha):
    s, q = tags.shape
    logs = np.concatenate(([0.0], np.cumsum(np.log(np.arange(1, q + 1)))))

    def by_luck(hits, others):
        n = hits + others
        chance = 0.5 ** n
        total = chance if hits == 0 else 0.0
        for x in range(1, n + 1):
            chance = chance * (n - x + 1) / x
            if x >= hits:
                total += chance
        return min(1.0, total)

    broke = (old > new).astype(np.int64)
    fixed = (new > old).astype(np.int64)
    bad, good = tags @ broke, tags @ fixed
    p = np.array([by_luck(int(b), int(f)) for b, f in zip(bad, good)])
    order = np.argsort(p, kind="stable")
    steps = p[order] * np.arange(s, 0, -1)
    steps = np.minimum(np.maximum.accumulate(steps), 1.0)
    raised = np.empty(s)
    raised[order] = steps
    gain = by_luck(int(fixed.sum()), int(broke.sum()))
    if (raised <= alpha).any():
        return raised, gain, "stop"
    return raised, gain, "ship" if gain <= alpha else "wait"


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        s, q, alpha = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        rows = np.array(data[at:at + (s + 2) * q], dtype=np.int64).reshape(s + 2, q)
        at += (s + 2) * q
        raised, gain, say = release_gate(rows[0], rows[1], rows[2:], alpha)
        print(" ".join("%.9f" % v for v in raised))
        print("%.9f %s" % (gain, say))


main()

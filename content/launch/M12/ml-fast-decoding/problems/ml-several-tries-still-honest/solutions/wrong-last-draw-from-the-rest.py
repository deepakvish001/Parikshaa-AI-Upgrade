import sys
import numpy as np


def many_tries(p_count, q_count, m):
    p, q = p_count / p_count.sum(), q_count / q_count.sum()
    ratio = np.full(len(p), np.inf)
    np.divide(p, q, out=ratio, where=q > 0)
    order = np.argsort(ratio, kind="stable")
    ends = ratio[order].tolist() + [float("inf")]
    # sums over the tokens from place i on
    p_left = np.append(np.cumsum(p[order][::-1])[::-1], 0.0).tolist()
    q_left = np.append(np.cumsum(q[order][::-1])[::-1], 0.0).tolist()
    taken, i, V = 0.0, 0, len(p)
    for _ in range(m):
        while i < V and ends[i] <= taken:
            i += 1
        missing = p_left[i] - taken * q_left[i]
        if i == V or missing <= 0.0:
            break
        taken += missing
    kept = np.minimum(p, taken * q)
    first = np.minimum(p, q)
    hit = min(1.0, first.sum())
    if hit > 0:
        none = (1.0 - hit) ** m
        rest = p - first
        hasty = first * ((1.0 - none) / hit) + none * (rest / rest.sum() if rest.sum() > 1e-12 else p)
    else:
        hasty = p
    return kept.sum(), kept, 0.5 * np.abs(hasty - p).sum()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, m = int(data[at]), int(data[at + 1])
        at += 2
        p_count = np.array(data[at:at + V], dtype=np.int64)
        q_count = np.array(data[at + V:at + 2 * V], dtype=np.int64)
        at += 2 * V
        chance, kept, wrong = many_tries(p_count, q_count, m)
        print("%.7f %.7f" % (chance, wrong))
        print(" ".join("%.7f" % x for x in kept))


main()

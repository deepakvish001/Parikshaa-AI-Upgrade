import sys
import numpy as np


def best_of(rewards, weights, n, mark):
    total = weights.sum()
    values, group = np.unique(rewards, return_inverse=True)
    inside = np.zeros(len(values), dtype=np.int64)
    np.add.at(inside, group, weights)
    upto = np.cumsum(inside) / total
    below = np.concatenate(([0.0], upto[:-1]))

    def chances(k):
        return upto ** k - below ** k

    sent = (inside / inside.max()) ** n
    sent = sent / sent.sum()
    share = weights / np.maximum(inside[group], 1)
    can = inside > 0
    moved = can & (sent > 0)
    kl = np.sum(sent[moved] * np.log(sent[moved] / (inside[moved] / total)))

    least = 0
    if mark < values[can].max():
        high = 1
        while chances(high) @ values < mark:
            high *= 2
        low = high // 2
        while high - low > 1:
            mid = (low + high) // 2
            if chances(mid) @ values < mark:
                low = mid
            else:
                high = mid
        least = high
    return sent[group] * share, sent @ values, kl, least


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, mark = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        rewards = np.array(data[at:at + m], dtype=np.int64)
        at += m
        weights = np.array(data[at:at + m], dtype=np.int64)
        at += m
        q, value, kl, least = best_of(rewards, weights, n, mark)
        print(" ".join("%.9f" % x for x in q))
        print("%.9f %.9f %d" % (value, kl, least))


main()

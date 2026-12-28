import sys
import numpy as np


def next_feed(up, down, m, card, place, click, cap):
    looks = np.concatenate(([1.0], np.cumprod((down + 1) / (up + 1))))
    weight = np.minimum(cap, 1 / looks)
    shown = np.bincount(card, minlength=m)
    seen = shown > 0

    def score(points):
        s = np.zeros(m)
        s[card] += points
        s = s / np.maximum(shown, 1)
        s[~seen] = s[seen].mean()
        return np.round(s, 9)

    plain = score(click)
    fair = score(click * weight[place - 1])
    P = len(looks)
    plain_feed = np.argsort(-plain, kind="stable")[:P]
    fair_feed = np.argsort(-fair, kind="stable")[:P]
    return looks, plain_feed, fair_feed, float(looks @ fair[plain_feed]), float(looks @ fair[fair_feed])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, m, n, cap = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        parts = []
        for size in (p - 1, p - 1, n, n, n):
            parts.append(np.array(data[at:at + size], dtype=np.int64))
            at += size
        up, down, card, place, click = parts
        looks, a, b, wa, wb = next_feed(up, down, m, card, place, click, cap)
        print(" ".join("%.6f" % x for x in looks))
        print(*a)
        print(*b)
        print("%.6f %.6f" % (wa, wb))


main()

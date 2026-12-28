import sys
import math

import numpy as np


def log_add(a, b):
    if a < b:
        a, b = b, a
    return a if b == -math.inf else a + math.log1p(math.exp(b - a))


def hear(logp, pair, gamma, beam):
    K = logp.shape[1]
    push = (gamma * pair).tolist()
    kept = {(): (0.0, -math.inf)}
    order = []
    for row in logp.tolist():
        fresh = {}

        def give(text, side, value):
            if value > -math.inf:
                sums = fresh.setdefault(text, [-math.inf, -math.inf])
                sums[side] = log_add(sums[side], value)

        for text, (quiet, sound) in kept.items():
            total = log_add(quiet, sound)
            last = text[-1] if text else 0
            give(text, 0, total + row[0])
            if text:
                give(text, 1, sound + row[last] + push[last][last])
            for c in range(1, K):
                base = quiet if c == last else total
                give(text + (c,), 1, base + row[c] + push[last][c])
        order = []
        for text, sums in fresh.items():
            total = log_add(sums[0], sums[1])
            order.append((-round(total, 9), len(text), text, total))
        order.sort()
        kept = {text: fresh[text] for _, _, text, _ in order[:beam]}
    return list(order[0][2]), order[0][3]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, K, beam = (int(x) for x in data[at:at + 3])
        gamma = float(data[at + 3])
        at += 4
        nums = np.array(data[at:at + (K + T) * K], dtype=np.float64).reshape(K + T, K)
        at += (K + T) * K
        text, total = hear(nums[K:].copy(), nums[:K].copy(), gamma, beam)
        print(" ".join(["%.6f" % total, str(len(text))] + [str(int(s)) for s in text]))


main()

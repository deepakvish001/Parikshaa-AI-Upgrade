import sys
import itertools
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, K, beam = (int(x) for x in data[at:at + 3])
        gamma = float(data[at + 3])
        at += 4
        nums = [float(x) for x in data[at:at + (K + T) * K]]
        at += (K + T) * K
        pair = [nums[i * K:i * K + K] for i in range(K)]
        logp = [nums[i * K:i * K + K] for i in range(K, K + T)]
        living = [()]
        order = []
        for t in range(T):
            groups = {}
            for path in living:
                for k in range(K):
                    longer = path + (k,)
                    text = tuple(s for s, _ in itertools.groupby(longer) if s != 0)
                    bonus = sum(pair[a][b] for a, b in zip((0,) + text, text))
                    weight = sum(logp[i][s] for i, s in enumerate(longer)) + gamma * bonus
                    groups.setdefault(text, []).append((weight, longer))
            order = []
            for text, members in groups.items():
                top = max(w for w, _ in members)
                total = top + math.log(math.fsum(math.exp(w - top) for w, _ in members))
                order.append((-round(total, 9), len(text), text, total))
            order.sort()
            order = order[:beam]
            living = [p for _, _, text, _ in order for _, p in groups[text]]
        _, size, text, total = order[0]
        print(" ".join(["%.6f" % total, str(size)] + [str(s) for s in text]))


main()

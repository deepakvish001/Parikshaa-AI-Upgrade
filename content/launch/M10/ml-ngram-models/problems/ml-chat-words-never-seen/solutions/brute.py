import sys
import math


def scores(train, test, W, cut):
    count = {}
    for w in train:
        count[w] = count.get(w, 0) + 1
    kept = {w for w in count if count[w] >= cut}
    unk = sum(1 for w in train if w not in kept)
    bottom = len(train) + len(kept) + 1
    outside = W - len(kept)
    plain, fair = [], []
    for w in test:
        if w in kept:
            p = (count[w] + 1) / bottom
            plain.append(math.log(p))
            fair.append(math.log(p))
        else:
            p = (unk + 1) / bottom
            plain.append(math.log(p))
            fair.append(math.log(p / outside))
    return math.exp(-math.fsum(plain) / len(test)), math.exp(-math.fsum(fair) / len(test))


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        W, N, M, q = data[at:at + 4]
        at += 4
        train = data[at:at + N]
        test = data[at + N:at + N + M]
        cuts = data[at + N + M:at + N + M + q]
        at += N + M + q
        both = [scores(train, test, W, c) for c in cuts]
        print(" ".join("%.6f" % b[0] for b in both))
        print(" ".join("%.6f" % b[1] for b in both))


main()

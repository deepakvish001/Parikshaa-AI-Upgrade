import sys
import math


def draw_from_shortlist(scores, k, p, us):
    ids = sorted(range(len(scores)), key=lambda i: (-scores[i], i))[:k]
    top = scores[ids[0]]
    weight = [math.exp(scores[i] - top) for i in ids]
    total = math.fsum(weight)
    chance = [w / total for w in weight]
    kept, share = [], 0.0
    for i, q in zip(ids, chance):
        kept.append((i, q))
        share += q
        if p < 1 and share >= p:
            break
    scaled = [(i, q / share) for i, q in kept]
    picks, chances = [], []
    for u in us:
        run = 0.0
        found = scaled[-1]
        for i, q in scaled:
            run += q
            if run > u:
                found = (i, q)
                break
        picks.append(found[0])
        chances.append(found[1])
    return len(kept), picks, chances


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, p, d = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        scores = [float(x) for x in data[at:at + n]]
        at += n
        u = [float(x) for x in data[at:at + d]]
        at += d
        kept, picks, chances = draw_from_shortlist(scores, k, p, u)
        print(kept)
        print(" ".join(str(x) for x in picks))
        print(" ".join("%.6f" % x for x in chances))


main()

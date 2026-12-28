import sys


def nudged_pick(scores, pairs, banned):
    best, best_score = -1, 0.0
    for w in range(len(scores)):
        if w in banned:
            continue
        s = scores[w]
        for who, much in pairs:
            if who == w:
                s += much
        if best == -1 or s > best_score:
            best, best_score = w, s
    return best, best_score


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        scores = [float(x) for x in data[at:at + n]]
        at += n
        c = int(data[at])
        at += 1
        pairs = []
        for _ in range(c):
            pairs.append((int(data[at]), float(data[at + 1])))
            at += 2
        b = int(data[at])
        at += 1
        banned = [int(x) for x in data[at:at + b]]
        at += b
        print("%d %.6f" % nudged_pick(scores, pairs, banned))


main()

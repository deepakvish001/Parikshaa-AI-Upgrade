import sys


def training_pairs(sentences, draws, a, w):
    text = [x for s in sentences for x in s]
    pairs = []
    for s, d in zip(sentences, draws):
        left = []
        for x, u in zip(s, d):
            count = 0
            for y in text:
                if y == x:
                    count += 1
            chance = (a / (count / len(text))) ** 0.5
            if chance > 1 or u < chance:
                left.append(x)
        for i in range(len(left)):
            for j in range(len(left)):
                if i != j and abs(i - j) <= w:
                    pairs.append((left[i], left[j]))
    return pairs


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        s, a, w = lines[at].split()
        at += 1
        sentences, draws = [], []
        for _ in range(int(s)):
            sentences.append([int(x) for x in lines[at].split()[1:]])
            draws.append([float(x) for x in lines[at + 1].split()])
            at += 2
        pairs = training_pairs(sentences, draws, float(a), int(w))
        print(" ".join([str(len(pairs))] + ["%d:%d" % p for p in pairs]))


main()

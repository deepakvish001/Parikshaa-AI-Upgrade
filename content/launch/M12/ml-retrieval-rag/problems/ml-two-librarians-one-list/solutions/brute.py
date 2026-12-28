import sys


def main():
    lines = sys.stdin.read().strip().split("\n")
    for case in range(int(lines[0])):
        a, b, w, s = lines[1 + 4 * case:5 + 4 * case]
        n, depth, c, k = map(int, a.split())
        w_word, w_sense = map(float, b.split())
        word = [float(x) for x in w.split()]
        sense = [float(x) for x in s.split()]
        by_word = sorted([i for i in range(n) if word[i] > 0], key=lambda i: (-word[i], i))[:depth]
        by_sense = sorted(range(n), key=lambda i: (-sense[i], i))[:depth]
        joined = []
        for i in range(n):
            if i not in by_word and i not in by_sense:
                continue
            score = 0.0
            if i in by_word:
                score += w_word / (c + by_word.index(i) + 1)
            if i in by_sense:
                score += w_sense / (c + by_sense.index(i) + 1)
            joined.append((-round(score, 12), i))
        joined.sort()
        joined = joined[:k]
        print(len(joined))
        for score, i in joined:
            print("%d %.9f" % (i, abs(score)))


main()

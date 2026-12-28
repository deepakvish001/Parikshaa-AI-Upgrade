import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        size, beam, longest, alpha = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        table = []
        for _ in range(size):
            table.append([float(v) for v in data[at:at + size]])
            at += size

        def score(words):
            total, before = 0.0, 0
            for w in words:
                total += table[before][w]
                before = w
            return total / len(words) ** alpha

        kept = [[]]
        for _ in range(longest):
            pool = []
            for words in kept:
                if words and words[-1] == 0:
                    pool.append(words)
                else:
                    pool += [words + [w] for w in range(size)]
            pool.sort(key=lambda words: (-round(score(words), 9), words))
            kept = pool[:beam]
            if all(words[-1] == 0 for words in kept):
                break
        print(len(kept))
        for words in kept:
            print("%.6f %s" % (score(words), " ".join(map(str, words))))


main()

import sys
import numpy as np


def encode_words(words, table):
    rank, made = {}, []
    for r, (left, right, new) in enumerate(table.tolist()):
        rank[left, right] = r
        made.append(new)
    nothing = len(made)
    known = {}

    def cut(word):
        last = -1
        while len(word) > 1:
            found = [rank.get(pair, nothing) for pair in zip(word, word[1:])]
            found = [r if r > last else nothing for r in found]
            best = last = min(found)
            if best == nothing:
                break
            out, j = [], 0
            while j < len(word):
                if j < len(found) and found[j] == best:
                    out.append(made[best])
                    j += 2
                else:
                    out.append(word[j])
                    j += 1
            word = out
        return np.array(word, dtype=np.int64)

    answer = []
    for w in words:
        key = tuple(w.tolist())
        if key not in known:
            known[key] = cut(list(key))
        answer.append(known[key])
    return answer


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        m, w = int(data[at]), int(data[at + 1])
        at += 2
        table = data[at:at + 3 * m].reshape(m, 3).copy()
        at += 3 * m
        words = []
        for _ in range(w):
            size = int(data[at])
            words.append(data[at + 1:at + 1 + size].copy())
            at += 1 + size
        for ids in encode_words(words, table):
            print(*[int(x) for x in ids])


main()

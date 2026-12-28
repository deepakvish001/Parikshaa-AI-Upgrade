import sys
import numpy as np


def stamp_words(words, stamps, limit):
    place = {s: k for k, s in enumerate(stamps)}
    longest = max(len(s) - 2 if s.startswith("##") else len(s) for s in stamps)
    unknown = len(stamps)
    result = []
    for word in words:
        n = len(word)
        ids, at = [], 0
        if n > limit:
            ids, at = [unknown], n
        while at < n:
            mark = "##" if at else ""
            for end in range(min(n, at + longest), at, -1):
                k = place.get(mark + word[at:end], place.get(word[at:end]))
                if k is not None:
                    break
            else:
                ids = [unknown]
                break
            ids.append(k)
            at = end
        result.append(ids)
    return result


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        v, m, limit = np.array(data[at:at + 3], dtype=np.int64).tolist()
        at += 3
        stamps, words = data[at:at + v], data[at + v:at + v + m]
        at += v + m
        for ids in stamp_words(words, stamps, limit):
            print(*([len(ids)] + list(ids)))


main()

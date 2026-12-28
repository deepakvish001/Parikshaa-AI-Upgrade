import sys
import numpy as np


def read_label(pieces, tags):
    word_of = np.cumsum([p[:2] != "##" for p in pieces]) - 1
    words = " ".join(pieces).replace(" ##", "").split(" ")
    spans = []
    before = ""
    for i, tag in enumerate(tags):
        kind = tag[2:]
        if tag[0] == "I" and kind == before:
            spans[-1][2] = i
        elif tag[0] == "B":
            spans.append([kind, i, i])
        else:
            kind = ""
        before = kind
    out = []
    taken = -1
    for kind, a, b in spans:
        first = max(int(word_of[a]), taken + 1)
        last = int(word_of[b])
        if first <= last:
            out.append((kind, first, last, " ".join(words[first:last + 1])))
            taken = last
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        pieces = data[at + 1:at + 1 + n]
        tags = data[at + 1 + n:at + 1 + 2 * n]
        at += 1 + 2 * n
        spans = read_label(pieces, tags)
        print(len(spans))
        for kind, first, last, text in spans:
            print(kind, first, last, text)


main()

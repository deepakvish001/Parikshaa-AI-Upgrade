import sys
import re

import numpy as np


def to_ids(text, words):
    place = {w: k for k, w in enumerate(words)}
    chunks = []
    for chunk in text.split():
        chunks += [chunk, " "]
    ids = []
    for chunk in chunks[:-1]:
        if chunk in place:
            ids.append(place[chunk])
        else:
            ids += [len(words) + ord(ch) % 256 for ch in chunk]
    return ids


def to_text(ids, words):
    out = ""
    for i in ids:
        if i < len(words):
            out += words[i]
        else:
            out += bytes([i - len(words)]).decode("utf-8", errors="replace")
    return out


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64).tolist()
    at = 1
    for _ in range(data[0]):
        v = data[at]
        at += 1
        rows = []
        for _ in range(v + 1):
            rows.append("".join(map(chr, data[at + 1:at + 1 + data[at]])))
            at += 1 + data[at]
        words, text = rows[:-1], rows[-1]
        ids = to_ids(text, words)
        back = to_text(ids, words)
        print(*([len(ids)] + ids))
        print(*([len(back)] + [ord(ch) for ch in back]))


main()

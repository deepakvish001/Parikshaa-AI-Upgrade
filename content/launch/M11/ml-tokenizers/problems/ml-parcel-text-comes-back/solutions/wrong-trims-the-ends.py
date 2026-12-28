import sys
import re

import numpy as np


def to_ids(text, words):
    place = {w: k for k, w in enumerate(words)}
    ids = []
    for chunk in re.findall("[ \t\n]|[^ \t\n]+", text.strip(" \t\n")):
        if chunk in place:
            ids.append(place[chunk])
        else:
            ids += [len(words) + b for b in chunk.encode("utf-8")]
    return ids


def to_text(ids, words):
    parts = [words[i].encode("utf-8") if i < len(words) else bytes([i - len(words)]) for i in ids]
    return b"".join(parts).decode("utf-8")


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

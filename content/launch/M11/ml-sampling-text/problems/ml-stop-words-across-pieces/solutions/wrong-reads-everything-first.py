import sys
import numpy as np


def cut_at_stop(pieces, stops):
    whole = "".join(pieces)
    hits = [(whole.find(w), len(w)) for w in stops if w in whole]
    if hits:
        cut, size = min(hits)
        read = 0
        for number, piece in enumerate(pieces, 1):
            read += len(piece)
            if read >= cut + size:
                return whole[:cut], number
    back = max(len(w) for w in stops) - 1
    text = ""
    for number, piece in enumerate(pieces, 1):
        begin = max(0, len(text) - back)
        text += piece
        found = [text.find(w, begin) for w in stops]
        found = [at for at in found if at >= 0]
        if found:
            return text[:min(found)], number
    return text, len(pieces)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, b = int(data[at]), int(data[at + 1])
        at += 2
        pieces = data[at:at + a]
        at += a
        stops = data[at:at + b]
        at += b
        text, number = cut_at_stop(pieces, stops)
        print('"%s" %d' % (text, number))


main()

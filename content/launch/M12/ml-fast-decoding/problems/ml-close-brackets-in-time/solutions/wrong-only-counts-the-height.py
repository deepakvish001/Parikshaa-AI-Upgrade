import sys
import numpy as np


OPENER = {")": "(", "]": "[", "}": "{"}


def boil_down(token):
    need, left = "", ""
    for ch in token:
        if ch in "([{":
            left += ch
        elif ch in OPENER:
            if not left:
                need = OPENER[ch] + need
            elif left[-1] == OPENER[ch]:
                left = left[:-1]
            else:
                return None
    return need, left


def write_closed(start, vocab, scores):
    T, V = len(scores), len(vocab)
    stack = boil_down(start)[1]
    parts = [boil_down(token) for token in vocab]
    grow = np.array([len(p[1]) - len(p[0]) if p else 0 for p in parts])
    groups = {}
    for w, p in enumerate(parts):
        if p:
            groups.setdefault(p[0], []).append(w)
    chosen, counts = [], []
    for i in range(T):
        fits = np.zeros(V + 1, dtype=bool)
        for need, members in groups.items():
            if len(stack) >= len(need):
                fits[members] = True
        fits[:V] &= len(stack) + grow <= T - 1 - i
        fits[V] = not stack
        w = int(np.argmax(np.where(fits, scores[i], np.iinfo(np.int64).min)))
        chosen.append(w)
        counts.append(int(fits.sum()))
        if w == V:
            break
        need, left = parts[w]
        stack = stack[:len(stack) - len(need)] + left
    return chosen, counts


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, V = int(data[at]), int(data[at + 1])
        start = "" if data[at + 2] == "-" else data[at + 2]
        vocab = data[at + 3:at + 3 + V]
        at += 3 + V
        scores = np.array(data[at:at + T * (V + 1)], dtype=np.int64).reshape(T, V + 1)
        at += T * (V + 1)
        chosen, counts = write_closed(start, vocab, scores)
        print(" ".join(str(int(x)) for x in chosen))
        print(" ".join(str(int(x)) for x in counts))


main()

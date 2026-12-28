import sys
import numpy as np


def write_by_the_rules(alphabet, table, accept, vocab, H, E):
    V = len(vocab)
    place = {ch: c for c, ch in enumerate(alphabet)}
    table, H, E = table.tolist(), H.tolist(), E.tolist()
    state, chosen = 0, []
    for h in H:
        best, pick, move = None, None, None
        for j in range(V + 1):
            s = state
            if j == V:
                if not accept[state]:
                    continue
            else:
                for ch in vocab[j]:
                    s = table[s][place[ch]] if ch in place else -1
                    if s == -1:
                        break
                if s == -1:
                    continue
            score = sum(a * b for a, b in zip(h, E[j]))
            if best is None or score > best:
                best, pick, move = score, j, s
        if best is None:
            break
        chosen.append(pick)
        if pick == V:
            break
        state = move
    return chosen, state


def main():
    data = sys.stdin.read().split()
    at = 1

    def ints(*shape):
        nonlocal at
        n = int(np.prod(shape))
        out = np.array(data[at:at + n], dtype=np.int64).reshape(shape)
        at += n
        return out

    for _ in range(int(data[0])):
        S, C, V, T, d = (int(x) for x in ints(5))
        alphabet = data[at]
        at += 1
        table = ints(S, C)
        accept = ints(S)
        vocab = data[at:at + V]
        at += V
        H = ints(T, d)
        E = ints(V + 1, d)
        chosen, state = write_by_the_rules(alphabet, table, accept, vocab, H, E)
        print(len(chosen), int(state), *[int(x) for x in chosen])


main()

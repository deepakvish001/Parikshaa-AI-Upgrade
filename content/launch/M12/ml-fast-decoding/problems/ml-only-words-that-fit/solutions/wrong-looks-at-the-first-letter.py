import sys
import numpy as np


def write_by_the_rules(alphabet, table, accept, vocab, H, E):
    V, dead = len(vocab), len(table)
    number = {ch: i for i, ch in enumerate(alphabet)}
    C = len(alphabet)
    # one more row: dead stays dead; column C: unknown character; column C + 1: after the word's end
    full = np.full((dead + 1, C + 2), dead)
    full[:dead, :C] = np.where(table < 0, dead, table)
    full[:, C + 1] = np.arange(dead + 1)
    longest = max(len(w) for w in vocab)
    chars = np.array([[number.get(ch, C) for ch in w] + [C + 1] * (longest - len(w)) for w in vocab])
    scores = H @ E.T
    low = scores.min() - 1
    known = {}
    state, chosen = 0, []
    for row in scores:
        if state not in known:
            after = np.full(V, state)
            for col in chars.T:
                after = full[after, col]
            after = np.append(after, state if accept[state] else dead)
            ok = np.append(full[state, chars[:, 0]] != dead, after[V] != dead)
            known[state] = (np.where(after == dead, state, after), ok)
        after, ok = known[state]
        j = int(np.argmax(np.where(ok, row, low)))
        if not ok[j]:
            break
        chosen.append(j)
        state = int(after[j])
        if j == V:
            break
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

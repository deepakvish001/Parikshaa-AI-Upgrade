import sys
import numpy as np


def write_by_the_rules(alphabet, table, accept, vocab, H, E):
    return [], 0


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

import sys


def walk(alphabet, table, state, word):
    for ch in word:
        if ch not in alphabet:
            return -1
        state = table[state][alphabet.index(ch)]
        if state == -1:
            return -1
    return state


def main():
    data = sys.stdin.read().split()
    at = 1

    def rows(n, m):
        nonlocal at
        out = []
        for _ in range(n):
            out.append([int(x) for x in data[at:at + m]])
            at += m
        return out

    for _ in range(int(data[0])):
        S, C, V, T, d = rows(1, 5)[0]
        alphabet = data[at]
        at += 1
        table = rows(S, C)
        accept = rows(1, S)[0]
        vocab = data[at:at + V]
        at += V
        H = rows(T, d)
        E = rows(V + 1, d)
        state, chosen = 0, []
        for h in H:
            best = None
            for j in range(V + 1):
                if j == V:
                    after = state if accept[state] == 1 else -1
                else:
                    after = walk(alphabet, table, state, vocab[j])
                if after == -1:
                    continue
                score = sum(x * y for x, y in zip(h, E[j]))
                if best is None or score > best[0]:
                    best = (score, j, after)
            if best is None:
                break
            chosen.append(best[1])
            state = best[2]
            if best[1] == V:
                break
        print(len(chosen), state, *chosen)


main()

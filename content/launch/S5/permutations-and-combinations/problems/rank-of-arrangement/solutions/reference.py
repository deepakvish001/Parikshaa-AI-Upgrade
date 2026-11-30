import sys

sys.setrecursionlimit(10000)


def rank_of(word, fact):
    # word has different letters. Returns its position (counting from 1) in the
    # dictionary-order list of all arrangements of its letters.
    m = len(word)
    if m == 0:
        return 1  # viz: base
    smaller = 0
    for c in word[1:]:
        if c < word[0]:
            smaller += 1
    below = smaller * fact[m - 1]  # viz: count
    return below + rank_of(word[1:], fact)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    fact = [1] * 21
    for i in range(1, 21):
        fact[i] = fact[i - 1] * i
    out = []
    for q in range(t):
        out.append(str(rank_of(data[1 + q].decode(), fact)))
    sys.stdout.write("\n".join(out) + "\n")


main()

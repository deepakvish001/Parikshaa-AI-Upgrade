import sys


def all_sentences(s, words):
    # Return all sentences that s can be cut into, in dictionary order.
    known = set(words)
    n = len(s)
    ends = [False] * (n + 1)
    ends[n] = True
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, min(n, i + 10) + 1):
            if ends[j] and s[i:j] in known:
                ends[i] = True
    found = []
    parts = []
    seen = set()

    def cut(i):
        if i == n:
            found.append(" ".join(parts))
            return
        if i in seen:
            return
        seen.add(i)
        for j in range(i + 1, min(n, i + 10) + 1):
            word = s[i:j]
            if ends[j] and word in known:
                parts.append(word)  # viz: take
                cut(j)
                parts.pop()

    if ends[0]:
        cut(0)
    return found


def main():
    data = sys.stdin.read().split()
    answer = all_sentences(data[0], data[2:])
    print(len(answer))
    for sentence in answer:
        print(sentence)


main()

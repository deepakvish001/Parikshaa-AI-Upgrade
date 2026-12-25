import sys


def pattern_starts(tape, word):
    # Return the 1-based start positions of word in tape, left to right.
    m = len(word)
    out = []
    for s in range(len(tape) - m + 1):
        t = 0
        while t < m and tape[s + t] == word[t]:
            t += 1
        if t == m:
            out.append(s + 1)
    return out
    pi = [0] * m
    for i in range(1, m):
        k = pi[i - 1]
        while k > 0 and word[i] != word[k]:
            k = pi[k - 1]
        if word[i] == word[k]:
            k += 1
        pi[i] = k
    found = []
    j = 0
    for i in range(len(tape)):
        while j > 0 and tape[i] != word[j]:
            j = pi[j - 1]
        if tape[i] == word[j]:
            j += 1
        if j == m:
            found.append(i - m + 2)
            j = pi[j - 1]
        matched = j  # viz: read
    return found


def main():
    data = sys.stdin.read().split()
    found = pattern_starts(data[0], data[1])
    print(len(found))
    if found:
        print(*found)


main()

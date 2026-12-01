import sys


def count_changes(w):
    # Each mirror pair (i, n - 1 - i) with i < n - 1 - i is looked at once. A pair whose two
    # letters differ needs exactly one change; a pair that matches needs none.
    n = len(w)
    changes = 0
    i = 0
    j = n - 1
    while i < j:
        if w[i] != w[j]:
            changes += 1
        i += 1
        j -= 1
    return changes


def fix_word(w):
    # The same walk, but now we repair each differing pair: the bigger letter becomes the
    # smaller one. That is one change per pair, and the smaller letter keeps the word as small
    # as possible in dictionary order. The middle letter of an odd word is never touched.
    s = list(w)
    i = 0
    j = len(s) - 1
    while i < j:
        if s[i] != s[j]:
            small = min(s[i], s[j])
            s[i] = small
            s[j] = small  # viz: fix
        i += 1
        j -= 1
    return "".join(s)


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        w = data[1 + k]
        answer = str(count_changes(w)) + " " + fix_word(w)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()

import sys
from bisect import bisect_left


def guard_path(n, orders):
    # orders is a list of (l, r, g). Return (pieces, kilometres of g) after each.
    starts = [1]
    owner = {1: 0}
    held = {0: n}
    answers = []

    def cut(x):
        if x <= n and x not in owner:
            i = bisect_left(starts, x)
            owner[x] = owner[starts[i - 1]]
            starts.insert(i, x)

    for l, r, g in orders:
        cut(l)
        cut(r + 1)
        i = bisect_left(starts, l)
        j = bisect_left(starts, r + 1)
        for k in range(i, j):
            end = starts[k + 1] if k + 1 < len(starts) else n + 1
            held[owner.pop(starts[k])] -= end - starts[k]
        del starts[i + 1:j]
        owner[l] = g
        held[g] = held.get(g, 0) + r - l + 1
        if i + 1 < len(starts) and owner[starts[i + 1]] == g:
            del owner[starts.pop(i + 1)]
        if i > 0 and owner[starts[i - 1]] == g:
            del owner[starts.pop(i)]
        answers.append((len(starts), held[g]))  # viz: done
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    orders = [tuple(data[i:i + 3]) for i in range(2, len(data), 3)]
    for pieces, share in guard_path(data[0], orders):
        print(pieces, share)


main()

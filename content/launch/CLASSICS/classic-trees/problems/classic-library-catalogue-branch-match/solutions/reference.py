import sys


def flatten(val, left, right):
    out, stack = [], [1]
    while stack:
        x = stack.pop()
        if x == 0:
            out.append(20001)
            continue
        out.append(val[x])
        stack.append(right[x])
        stack.append(left[x])
    return out


def is_branch(n, val, left, right, m, sval, sleft, sright):
    # Cards are 1..n and 1..m, card 1 is the top, 0 means no card. Return 1 or 0.
    text = flatten(val, left, right)
    pat = flatten(sval, sleft, sright)
    fail = [0] * len(pat)
    k = 0
    for i in range(1, len(pat)):
        while k and pat[i] != pat[k]:
            k = fail[k - 1]
        if pat[i] == pat[k]:
            k += 1
        fail[i] = k
    got = 0
    for x in text:
        while got and x != pat[got]:
            got = fail[got - 1]
        if x == pat[got]:
            got += 1  # viz: hit
        if got == len(pat):
            return 1
    return 0


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    pos = 2
    trees = []
    for size in (n, m):
        val, left, right = [0] * (size + 1), [0] * (size + 1), [0] * (size + 1)
        for i in range(1, size + 1):
            val[i], left[i], right[i] = d[pos], d[pos + 1], d[pos + 2]
            pos += 3
        trees.append((val, left, right))
    print(is_branch(n, *trees[0], m, *trees[1]))


main()

import sys


def no(why):
    print(why)
    sys.exit(1)


def mirror_words(s):
    # palindromic tree: one node for each different palindrome
    s = [int(c) for c in s]
    go = [[0, 0], [0, 0]]
    size, link = [-1, 0], [0, 0]
    last = 1
    for i, c in enumerate(s):
        while i - size[last] - 1 < 0 or s[i - size[last] - 1] != c:
            last = link[last]
        if not go[last][c]:
            up = link[last]
            if size[last] == -1:
                to = 1
            else:
                while i - size[up] - 1 < 0 or s[i - size[up] - 1] != c:
                    up = link[up]
                to = go[up][c]
            go.append([0, 0])
            size.append(size[last] + 2)
            link.append(to)
            go[last][c] = len(go) - 1
        last = go[last][c]
    return len(go) - 2


data = [int(x) for x in open(sys.argv[1]).read().split()]
out = open(sys.argv[3]).read().split()
if len(out) != data[0]:
    no(f"expected {data[0]} rows, got {len(out)}")
for i in range(data[0]):
    n, k, row = data[2 * i + 1], data[2 * i + 2], out[i]
    exists = k == n or 8 <= k and not (k == 9 and n % 6 == 0 and n >= 24)
    if row == "-1":
        if exists:
            no(f"order {i + 1}: a row exists")
        continue
    if len(row) != n or set(row) - {"0", "1"}:
        no(f"order {i + 1}: not a string of {n} zeros and ones")
    if row.count("0") * 2 != n:
        no(f"order {i + 1}: the colours are not balanced")
    have = mirror_words(row)
    if have != k:
        no(f"order {i + 1}: the row has {have} mirror words, not {k}")
    if not exists:
        no(f"order {i + 1}: a row was found although none should exist: the reference is wrong")

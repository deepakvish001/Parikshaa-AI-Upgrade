from bisect import bisect_left, bisect_right


def nearest_before(w, D):
    # position (from 1) of the latest earlier look-alike of each bag, 0 if none
    keys = sorted(set(w))
    size = 1
    while size < len(keys):
        size *= 2
    tree = [0] * (2 * size)
    found = []
    for i, x in enumerate(w, 1):
        a = size + bisect_left(keys, x - D)
        b = size + bisect_right(keys, x + D)
        best = 0
        while a < b:
            if a & 1:
                if tree[a] > best:
                    best = tree[a]
                a += 1
            if b & 1:
                b -= 1
                if tree[b] > best:
                    best = tree[b]
            a >>= 1
            b >>= 1
        found.append(best)
        node = size + bisect_left(keys, x)
        while node:
            tree[node] = i
            node >>= 1
    return found


def count_clear(w, D, queries):
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


main()

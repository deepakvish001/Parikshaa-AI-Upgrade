import sys


def sorted_letters(a, c, w, changes):
    # changes holds (i, x, y, z) with i from 1. Return the answer after each change.
    n = len(a)
    size = 1
    while size < n:
        size *= 2
    far = 10**18
    node = [(0, far, far, 0)] * (2 * size)

    def leaf(letters, counter, van):
        cut = min(letters, van)
        return (letters, letters, counter + cut, counter)

    def join(p, r):
        a00, a01, a10, a11 = p
        b00, b01, b10, b11 = r
        return (min(a00 + b00, a01 + b10), min(a00 + b01, a01 + b11),
                min(a10 + b00, a11 + b10), min(a10 + b01, a11 + b11))

    for k in range(n):
        node[size + k] = leaf(a[k], c[k], w[k])  # viz: leaf
    for k in range(size - 1, 0, -1):
        node[k] = join(node[2 * k], node[2 * k + 1])
    answer = []
    for i, x, y, z in changes:
        k = size + i - 1
        node[k] = leaf(x, y, z)
        k //= 2
        while k:
            node[k] = join(node[2 * k], node[2 * k + 1])
            k //= 2
        best = min(sum(node[size + k][0] for k in range(n)), sum(node[size + k][3] for k in range(n)))
        answer.append(best)
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[:2]
    a = data[2:2 + n]
    c = data[2 + n:2 + 2 * n]
    w = data[2 + 2 * n:2 + 3 * n]
    at = 2 + 3 * n
    changes = [tuple(data[at + 4 * k:at + 4 * k + 4]) for k in range(q)]
    print(*sorted_letters(a, c, w, changes), sep="\n")


main()

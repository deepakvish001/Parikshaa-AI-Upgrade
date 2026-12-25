import sys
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
        a = size + bisect_left(keys, min(x, x - D + 1))
        b = size + bisect_right(keys, max(x, x + D - 1))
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
    n = len(w)
    left = nearest_before(w, D)
    right = [n + 1 - p for p in reversed(nearest_before(w[::-1], D))]
    changes = [[] for _ in range(n + 2)]
    for i in range(1, n + 1):
        low, high = left[i - 1] + 1, right[i - 1] - 1
        changes[low].append((i, high, 1))
        changes[i + 1].append((i, high, -1))  # viz: bag
    order = sorted(range(len(queries)), key=lambda k: queries[k][0])
    tree = [0] * (n + 2)
    answer = [0] * len(queries)
    done = 0
    for l in range(1, n + 1):
        for first, last, sign in changes[l]:
            for at, value in ((first, sign), (last + 1, -sign)):
                while at <= n:
                    tree[at] += value
                    at += at & -at
        while done < len(order) and queries[order[done]][0] == l:
            at = queries[order[done]][1]
            total = 0
            while at:
                total += tree[at]
                at &= at - 1
            answer[order[done]] = total
            done += 1
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, D = data[0], data[1], data[2]
    rest = data[3 + n:]
    queries = list(zip(rest[0::2], rest[1::2]))
    print("\n".join(map(str, count_clear(data[3:3 + n], D, queries))))


main()

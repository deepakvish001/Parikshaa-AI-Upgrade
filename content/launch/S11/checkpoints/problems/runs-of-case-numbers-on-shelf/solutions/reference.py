import sys


def count_runs(a, x, y):
    # a[i] is the case number of box i + 1; question j is (x[j], y[j]). Return the list of answers.
    n = len(a)
    last = [0] * (n + 2)
    # a persistent tree of three levels with 40 children each: a node holds the sums of its children
    empty_leaf = [0] * 40
    empty_mid = ([0] * 40, [empty_leaf] * 40)
    top = ([0] * 40, [empty_mid] * 40)

    def add(root, pos, delta):
        i, j, k = pos // 1600, pos // 40 % 40, pos % 40
        sums, kids = root
        mid_sums, mid_kids = kids[i]
        sums, kids = sums[:], kids[:]
        mid_sums, mid_kids = mid_sums[:], mid_kids[:]
        leaf = mid_kids[j][:]
        sums[i] += delta
        mid_sums[j] += delta
        leaf[k] += delta
        mid_kids[j] = leaf
        kids[i] = (mid_sums, mid_kids)
        return (sums, kids)

    version = [top]
    for r in range(1, n + 1):
        v = a[r - 1]
        for w in (v, v - 1):
            if w >= 1 and last[w] > last[w + 1]:
                top = add(top, last[w], -1)
                if last[w + 1]:
                    top = add(top, last[w + 1], 1)
        last[v] = r
        top = add(top, r, 1)
        if last[v + 1]:
            top = add(top, last[v + 1], -1)
        version.append(top)
    answers = []
    previous = 0
    for p, s in zip(x, y):
        l = (p + previous) % n + 1
        r = (s + previous) % n + 1
        if l > r:
            l, r = r, l
        i, j, k = l // 1600, l // 40 % 40, l % 40
        sums, kids = version[r]
        mid_sums, mid_kids = kids[i]
        previous = sum(sums[i + 1:]) + sum(mid_sums[j + 1:]) + sum(mid_kids[j][k:])  # viz: ask
        answers.append(previous)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    rest = data[2 + n:]
    print(*count_runs(data[2:2 + n], rest[0::2], rest[1::2]))


main()

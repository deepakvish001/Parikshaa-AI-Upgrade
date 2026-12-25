import sys


def booth_groups(n, parent, open_, requests):
    # parent[i] for i = 2..n; open_ is a string of 0 and 1; requests are (kind, v). Return the answers of kind 2.
    span = [1] * (n + 1)
    for v in range(n, 1, -1):
        span[parent[v]] += span[v]
    start = [0] * (n + 1)
    free = [1] * (n + 1)
    for v in range(2, n + 1):
        start[v] = free[parent[v]]
        free[parent[v]] += span[v]
        free[v] = start[v] + 1
    size, height = 1, 0
    while size < n:
        size *= 2
        height += 1
    on = [0] * (2 * size)
    both = [0] * (2 * size)
    none = [0] * (2 * size)
    lazy = [0] * size

    def flip_node(i, length):
        on[i] = length - on[i]
        both[i], none[i] = none[i], both[i]
        if i < size:
            lazy[i] ^= 1

    def push(leaf):
        for h in range(height, 0, -1):
            i = leaf >> h
            if lazy[i]:
                flip_node(2 * i, 1 << (h - 1))
                flip_node(2 * i + 1, 1 << (h - 1))
                lazy[i] = 0

    def pull(leaf):
        i, length = leaf >> 1, 2
        while i:
            left, right = 2 * i, 2 * i + 1
            if lazy[i]:
                on[i] = length - on[left] - on[right]
                both[i] = none[left] + none[right]
                none[i] = both[left] + both[right]
            else:
                on[i] = on[left] + on[right]
                both[i] = both[left] + both[right]
                none[i] = none[left] + none[right]
            i >>= 1
            length *= 2

    for v in range(1, n + 1):
        leaf = size + start[v]
        mine = int(open_[v - 1])
        above = int(open_[parent[v] - 1]) if v > 1 else 0
        on[leaf] = mine
        both[leaf] = mine & above
        none[leaf] = (1 - mine) & (1 - above)
    for i in range(size - 1, 0, -1):
        on[i] = on[2 * i] + on[2 * i + 1]
        both[i] = both[2 * i] + both[2 * i + 1]
        none[i] = none[2 * i] + none[2 * i + 1]
    answers = []
    for kind, v in requests:
        first, last = size + start[v], size + start[v] + span[v] - 1
        push(first)  # viz: request
        push(last)
        lo, hi, length = first, last + 1, 1
        opened = links = 0
        while lo < hi:
            if lo & 1:
                if kind == 1:
                    flip_node(lo, length)
                else:
                    opened += on[lo]
                    links += both[lo]
                lo += 1
            if hi & 1:
                hi -= 1
                if kind == 1:
                    flip_node(hi, length)
                else:
                    opened += on[hi]
                    links += both[hi]
            lo >>= 1
            hi >>= 1
            length *= 2
        if kind == 1:
            pull(first)
            pull(last)
        push(first)
        mine = on[first]
        above = both[first] if mine else 1 - none[first]
        if kind == 1:
            above ^= 1
            both[first] = mine & above
            none[first] = (1 - mine) & (1 - above)
            pull(first)
        else:
            answers.append(opened - links + (mine & above))
    return answers


def main():
    d = sys.stdin.read().split()
    n, q = int(d[0]), int(d[1])
    parent = [0, 0] + [int(x) for x in d[3:n + 2]]
    requests = [(int(d[i]), int(d[i + 1])) for i in range(n + 2, n + 2 + 2 * q, 2)]
    for x in booth_groups(n, parent, d[2], requests):
        print(x)


main()

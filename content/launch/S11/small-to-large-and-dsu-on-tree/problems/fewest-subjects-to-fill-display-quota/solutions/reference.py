import sys


def min_subjects(n, parent, subject, quota):
    # All lists are 1-indexed; parent[1] is 0. Return the answers for branches 1..n.
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for v in range(n, 1, -1):
        p = parent[v]
        size[p] += size[v]
        if heavy[p] == 0 or size[v] > size[heavy[p]]:
            heavy[p] = v
    # order: every area is one block, the heavy child right after its parent
    start = [0] * (n + 1)
    free = [0] * (n + 1)
    order = [0] * n
    for v in range(1, n + 1):
        p = parent[v]
        if v > 1:
            if heavy[p] == v:
                start[v] = start[p] + 1
            else:
                start[v] = free[p]
                free[p] += size[v]
        free[v] = start[v] + 1 + (size[heavy[v]] if heavy[v] else 0)
        order[start[v]] = v
    count = [0] * (n + 1)
    groups = [0] * (n + 1)
    books = [0] * (n + 1)
    top = 1 << (n.bit_length() - 1)

    def change(frequency, sign):
        i = n + 1 - frequency
        weight = sign * frequency
        while i <= n:
            groups[i] += sign
            books[i] += weight
            i += i & -i

    def add(x):
        s = subject[x]
        if count[s]:
            change(count[s], -1)
        count[s] += 1
        change(count[s], 1)

    def fewest(need):
        place, got, picked, step = 0, 0, 0, top
        while step:
            if place + step <= n and got + books[place + step] < need:
                place += step
                got += books[place]
                picked += groups[place]
            step >>= 1
        frequency = n - place
        return picked + (need - got + frequency - 1) // frequency

    answer = [-1] * (n + 1)
    for first in range(n - 1, -1, -1):
        head = order[first]
        if head > 1 and heavy[parent[head]] == head:
            continue
        last = first
        while heavy[order[last]]:
            last += 1
        for at in range(last, first - 1, -1):
            v = order[at]
            add(v)
            skip = size[heavy[v]] if heavy[v] else 0
            for k in range(at + 1 + skip, at + size[v]):
                add(order[k])
            if quota[v] <= size[v]:
                answer[v] = fewest(quota[v])  # viz: ask
        for k in range(first, first + size[head]):
            s = subject[order[k]]
            if count[s]:
                change(count[s], -1)
                count[s] = 0  # viz: clear
    return answer[1:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    parent = [0, 0] + data[1:n]
    subject = [0] + data[n:2 * n]
    quota = [0] + data[2 * n:3 * n]
    print(*min_subjects(n, parent, subject, quota))


main()

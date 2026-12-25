import sys
from bisect import bisect_left, bisect_right


def rail_cranes(g, length, positions, commands):
    # commands are (1, i, x) or (2, i, 0) with i from 1. Return the answers of type 2.
    n = len(positions)
    top = length - (n - 1) * g
    starts = list(range(n))
    value = [p - i * g for i, p in enumerate(positions)]
    tree = [0] * (n + 1)

    def add(at, amount):
        at += 1
        while at <= n:
            tree[at] += amount
            at += at & -at

    def add_range(a, z, amount):
        add(a, amount)
        add(z, -amount)

    answers = []
    for kind, crane, x in commands:
        i = crane - 1
        if kind == 2:
            total, at = 0, i + 1
            while at > 0:
                total += tree[at]
                at &= at - 1
            run = value[starts[bisect_right(starts, i) - 1]]
            answers.append(abs(run + i * g - positions[i]))
            continue
        y = min(max(x - i * g, 0), top)
        k = bisect_right(starts, i) - 1
        old = value[starts[k]]
        if y > old:
            end = k + 1
            a = i
            while True:
                z = starts[end] if end < len(starts) else n
                add_range(a, z, y - value[starts[k if a == i else end - 1]])  # viz: push
                if z == n or value[z] >= y:
                    break
                a = z
                end += 1
            first = k if starts[k] == i else k + 1
            starts[first:end] = [i]
            value[i] = y
        elif y < old:
            end = k + 1
            z = i + 1
            if z < n and (end == len(starts) or starts[end] != z):
                value[z] = old
                starts.insert(end, z)
            j = k
            while j >= 0 and value[starts[j]] > y:
                add_range(starts[j], z, value[starts[j]] - y)  # viz: pull
                z = starts[j]
                j -= 1
            starts[j + 1:k + 1] = [z]
            value[z] = y
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, g, length = data[:4]
    at = 4 + n
    commands = []
    for _ in range(q):
        if data[at] == 1:
            commands.append((1, data[at + 1], data[at + 2]))
            at += 3
        else:
            commands.append((2, data[at + 1], 0))
            at += 2
    for answer in rail_cranes(g, length, data[4:4 + n], commands):
        print(answer)


main()

import sys
from random import random

left, right, pri = [0], [0], [2.0]
first, step, run, size, total, flag = [0], [0], [0], [0], [0], [0]


def node(a, d, c):
    left.append(0)
    right.append(0)
    pri.append(random())
    first.append(a)
    step.append(d)
    run.append(c)
    size.append(c)
    total.append(c * a + d // 2 * c * (c - 1))
    flag.append(0)
    return len(run) - 1


def flip(t):
    if t:
        flag[t] ^= 1
        left[t], right[t] = right[t], left[t]
        first[t] += step[t] * (run[t] - 1)
        step[t] = -step[t]


def push(t):
    if flag[t]:
        flip(left[t])
        flip(right[t])
        flag[t] = 0


def pull(t):
    a, b, c = left[t], right[t], run[t]
    size[t] = size[a] + size[b] + c
    total[t] = total[a] + total[b] + c * first[t] + step[t] // 2 * c * (c - 1)


def merge(a, b):
    if not a:
        return b
    if not b:
        return a
    if pri[a] < pri[b]:
        push(a)
        right[a] = merge(right[a], b)
        pull(a)
        return a
    push(b)
    left[b] = merge(a, left[b])
    pull(b)
    return b


def split(t, k):
    if not t:
        return 0, 0
    push(t)
    before = size[left[t]]
    if k <= before:
        x, left[t] = split(left[t], k)
        pull(t)
        return x, t
    if k >= before + run[t]:
        right[t], y = split(right[t], k - before - run[t])
        pull(t)
        return t, y
    cut = k - before
    tail = node(first[t] + step[t] * cut, step[t], run[t] - cut)
    run[t] = cut
    rest, right[t] = right[t], 0
    pull(t)
    return t, merge(tail, rest)


def sunny_sums(n, actions):
    roots = [node(1, 2, (n + 1) // 2), node(2, 2, n // 2) if n > 1 else 0]
    answers = []
    for kind, l, r in actions:
        bounds = ((l // 2, (r + 1) // 2), ((l - 1) // 2, r // 2))
        head, mid, tail = [0, 0], [0, 0], [0, 0]
        for side in (0, 1):
            lo, hi = bounds[side]
            head[side], rest = split(roots[side], lo)
            mid[side], tail[side] = split(rest, hi - lo)
        if kind == 1:
            flip(mid[0])
            flip(mid[1])
            if (r - l + 1) % 2 == 0:
                mid.reverse()
        elif kind == 2:
            mid.reverse()
        else:
            answers.append(total[mid[0] if l % 2 else mid[1]])
        for side in (0, 1):
            roots[side] = merge(head[side], merge(mid[side], tail[side]))  # viz: join
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    actions = list(zip(data[2::3], data[3::3], data[4::3]))
    print("\n".join(map(str, sunny_sums(n, actions))))


main()

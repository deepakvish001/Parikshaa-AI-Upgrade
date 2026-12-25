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
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


main()

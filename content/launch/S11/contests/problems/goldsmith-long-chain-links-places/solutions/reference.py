import sys
import random


# orders is a list of lists, for example [1, l, r] or [4, x]. Return the answers to types 3 and 4.
def chain_answers(n, orders):
    left, right, par = [0], [0], [0]
    pri, start, length, total, turned, lazy = [0.0], [0], [0], [0], [0], [0]

    def make(s, count):
        left.append(0)
        right.append(0)
        par.append(0)
        pri.append(random.random())
        start.append(s)
        length.append(count)
        total.append(count)
        turned.append(0)
        lazy.append(0)
        return len(left) - 1

    def pull(t):
        a, b = left[t], right[t]
        total[t] = total[a] + total[b] + length[t]
        par[a] = t
        par[b] = t

    def push(t):
        if lazy[t]:
            a, b = left[t], right[t]
            left[t], right[t] = b, a
            turned[t] ^= 1
            lazy[a] ^= 1
            lazy[b] ^= 1
            lazy[t] = 0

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
        before = total[left[t]]
        if k <= before:
            a, b = split(left[t], k)
            left[t] = b
            pull(t)
            return a, t
        if k >= before + length[t]:
            a, b = split(right[t], k - before - length[t])
            right[t] = a
            pull(t)
            return t, b
        o = k - before
        rest = length[t] - o
        if turned[t]:
            other = make(start[t], rest)
            start[t] += rest
        else:
            other = make(start[t] + o, rest)
        turned[other] = turned[t]
        length[t] = o
        tail = right[t]
        right[t] = 0
        pull(t)
        return t, merge(other, tail)

    node_of = {}
    root, at = 0, 1
    for x in sorted({order[1] for order in orders if order[0] == 4}):
        if x > at:
            root = merge(root, make(at, x - at))
        node_of[x] = make(x, 1)
        root = merge(root, node_of[x])
        at = x + 1
    if at <= n:
        root = merge(root, make(at, n - at + 1))
    answers = []
    for order in orders:
        kind = order[0]  # viz: order
        if kind == 1:
            l, r = order[1], order[2]
            a, b = split(root, l - 1)
            b, c = split(b, r - l + 1)
            lazy[b] ^= 1
            root = merge(merge(a, b), c)
        elif kind == 2:
            l, r, k = order[1], order[2], order[3]
            a, b = split(root, l - 1)
            b, c = split(b, r - l + 1)
            e, f = split(merge(a, c), k - 1)
            root = merge(merge(e, b), f)
        elif kind == 3:
            p, t = order[1], root
            while True:
                push(t)
                before = total[left[t]]
                if p <= before:
                    t = left[t]
                elif p > before + length[t]:
                    p -= before + length[t]
                    t = right[t]
                else:
                    o = p - before - 1
                    answers.append(start[t] + (length[t] - 1 - o if turned[t] else o))
                    break
        else:
            node = node_of[order[1]]
            path = [node]
            while path[-1] != root:
                path.append(par[path[-1]])
            for t in reversed(path):
                push(t)
            place = total[left[node]] + 1
            for i in range(len(path) - 1):
                child, up = path[i], path[i + 1]
                if right[up] == child:
                    place += total[left[up]] + length[up]
            answers.append(place)
    return answers


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    orders = [list(map(int, lines[i].split())) for i in range(1, q + 1)]
    print(*chain_answers(n, orders), sep="\n")


main()

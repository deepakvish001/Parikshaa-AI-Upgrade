import sys


def answer_cage(kind, plan, value):
    # Line i has kind[i], the old plan plan[i] and value[i] (x or w, else 0). Return the answers in order.
    values = sorted({x for k, x in zip(kind, value) if k <= 2}) or [1]
    rank = {x: i for i, x in enumerate(values)}
    last = len(values) - 1
    # the tree of wagons; node 0 is no wagon
    parent, jump, depth, root = [0], [0], [0], [0]
    # the count trees; tree node 0 is empty
    left, right, number, total = [0], [0], [0], [0]
    # each plan: its two end nodes and the top node of the path
    front, back, top = [0], [0], [0]
    answers = []

    def step_down(node, above):
        # the node just below `above` on the way to `node`
        want = depth[above] + 1
        while depth[node] > want:
            node = jump[node] if depth[jump[node]] >= want else parent[node]
        return node

    for k, p, x in zip(kind, plan, value):
        f, b, t = front[p], back[p], top[p]
        if k == 6:
            c, d, e, g = root[f], root[b], root[t], root[parent[t]]
            lo, hi, taken = 0, last, 0
            while lo < hi:
                mid = (lo + hi) >> 1
                c1, d1, e1, g1 = left[c], left[d], left[e], left[g]
                weight = total[c1] + total[d1] - total[e1] - total[g1]
                if weight <= x:
                    x -= weight
                    taken += number[c1] + number[d1] - number[e1] - number[g1]
                    c, d, e, g = right[c], right[d], right[e], right[g]
                    lo = mid + 1
                else:
                    c, d, e, g = c1, d1, e1, g1
                    hi = mid
            taken += min(number[c] + number[d] - number[e] - number[g], x // values[lo])
            answers.append(taken)  # viz: ask
            continue
        if k <= 2:
            u = f if k == 1 else b
            node = len(parent)
            parent.append(u)
            depth.append(depth[u] + 1)
            j = jump[u]
            jump.append(jump[j] if depth[u] - depth[j] == depth[j] - depth[jump[j]] else u)
            old, new = root[u], len(left)
            root.append(new)
            lo, hi, spot = 0, last, rank[x]
            while lo < hi:
                number.append(number[old] + 1)
                total.append(total[old] + x)
                new += 1
                mid = (lo + hi) >> 1
                if spot <= mid:
                    left.append(new)
                    right.append(right[old])
                    old = left[old]
                    hi = mid
                else:
                    left.append(left[old])
                    right.append(new)
                    old = right[old]
                    lo = mid + 1
            left.append(0)
            right.append(0)
            number.append(number[old] + 1)
            total.append(total[old] + x)
            if f == 0:
                f = b = t = node
            elif k == 1:
                f = node
            else:
                b = node
        elif k == 5:
            f, b = b, f
        elif f == b:
            f = b = t = 0
        elif k == 3:
            if f == t:
                f = t = step_down(b, f)
            else:
                f = parent[f]
        else:
            if b == t:
                b = t = step_down(f, b)
            else:
                b = parent[b]
        front.append(f)
        back.append(b)
        top.append(t)  # viz: plan
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    kind, plan, value = [], [], []
    at = 1
    for _ in range(data[0]):
        k = data[at]
        kind.append(k)
        plan.append(data[at + 1])
        if 3 <= k <= 5:
            value.append(0)
            at += 2
        else:
            value.append(data[at + 2])
            at += 3
    print(*answer_cage(kind, plan, value), sep="\n")


main()

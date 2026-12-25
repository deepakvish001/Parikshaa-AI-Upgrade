import sys


def wire_needed(x, w, events):
    # events: (1, i, v) pole i now serves v houses, (2, l, r) question.
    n = len(x)
    size = 1
    while size <= n:
        size *= 2
    count = [0] * (2 * size)
    moment = [0] * (2 * size)
    for i in range(n):
        count[size + i] = w[i]
        moment[size + i] = w[i] * x[i]
    for node in range(size - 1, 0, -1):
        count[node] = count[2 * node] + count[2 * node + 1]
        moment[node] = moment[2 * node] + moment[2 * node + 1]

    def prefix(tree, end):
        lo, hi, total = size, size + end, 0
        while lo < hi:
            if hi & 1:
                hi -= 1
                total += tree[hi]
            lo //= 2
            hi //= 2
        return total

    answers = []
    for t, a, b in events:
        if t == 1:
            node = size + a - 1
            more = b - count[node]
            while node:
                count[node] += more
                moment[node] += more * x[a - 1]
                node //= 2
            continue
        before, upto = prefix(count, a - 1), prefix(count, b)
        houses = upto - before
        if houses == 0:
            answers.append(0)
            continue
        need = before + (houses + 1) // 2
        node = 1
        while node < size:
            node *= 2
            if count[node] < need:  # viz: down
                need -= count[node]
                node += 1
        p = node - size
        near = prefix(count, p + 1)
        near_moment = prefix(moment, p + 1)
        left = x[p] * (near - before) - (near_moment - prefix(moment, a - 1))
        right = (prefix(moment, b) - near_moment) - x[p] * (upto - near)
        answers.append(left + right)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    x = data[2:2 + n]
    w = data[2 + n:2 + 2 * n]
    rest = data[2 + 2 * n:]
    events = [tuple(rest[3 * i:3 * i + 3]) for i in range(q)]
    print("\n".join(map(str, wire_needed(x, w, events))))


main()

import sys


def push_left(stack, left, u):
    while u:
        stack.append(u)
        u = left[u]


def merged_scores(key1, left1, right1, key2, left2, right2):
    # Index 0 is unused; node 1 is the root if the tree has a node. Return all keys in order.
    def after(key, left, right, last):
        u, best = (1 if len(key) > 1 else 0), None
        while u:
            if key[u] > last:
                best, u = key[u], left[u]
            else:
                u = right[u]
        return best

    scores = []
    a = after(key1, left1, right1, -10**9)
    b = after(key2, left2, right2, -10**9)
    while a is not None or b is not None:
        if a is not None and (b is None or a <= b):
            scores.append(a)
            a = after(key1, left1, right1, a)
        else:
            scores.append(b)
            b = after(key2, left2, right2, b)
    return scores


def build(keys):
    size = len(keys)
    left, right, path = [0] * size, [0] * size, []
    for i in range(1, size):
        if path:
            if keys[i] < keys[path[-1]]:
                left[path[-1]] = i
            else:
                above = path.pop()
                while path and keys[path[-1]] < keys[i]:
                    above = path.pop()
                right[above] = i
        path.append(i)
    return left, right


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    m = int(data[n + 1])
    key1 = [0] + [int(x) for x in data[1:n + 1]]
    key2 = [0] + [int(x) for x in data[n + 2:n + 2 + m]]
    left1, right1 = build(key1)
    left2, right2 = build(key2)
    print(*merged_scores(key1, left1, right1, key2, left2, right2))


main()

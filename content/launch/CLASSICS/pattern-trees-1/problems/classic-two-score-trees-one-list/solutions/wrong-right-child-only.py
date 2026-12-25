import sys


def push_left(stack, left, u):
    while u:
        stack.append(u)
        u = left[u]


def merged_scores(key1, left1, right1, key2, left2, right2):
    # Index 0 is unused; node 1 is the root if the tree has a node. Return all keys in order.
    one, two = [], []
    push_left(one, left1, 1 if len(key1) > 1 else 0)
    push_left(two, left2, 1 if len(key2) > 1 else 0)
    scores = []
    while one or two:
        if one and (not two or key1[one[-1]] <= key2[two[-1]]):
            u = one.pop()
            scores.append(key1[u])
            if right1[u]:
                one.append(right1[u])  # viz: one
        else:
            u = two.pop()
            scores.append(key2[u])
            if right2[u]:
                two.append(right2[u])  # viz: two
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

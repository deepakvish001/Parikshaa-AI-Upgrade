def push_left(stack, left, u):
    while u:
        stack.append(u)
        u = left[u]


def merged_scores(key1, left1, right1, key2, left2, right2):
    # Index 0 is unused; node 1 is the root if the tree has a node. Return all keys in order.
    # TODO: your code here
    return []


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
    # read the input, solve, print
    pass


main()

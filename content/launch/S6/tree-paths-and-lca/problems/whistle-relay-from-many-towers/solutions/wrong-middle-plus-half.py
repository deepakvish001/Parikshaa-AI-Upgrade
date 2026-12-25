import sys


class Node:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None


def build(a):
    # a is the level order, -1 for no child
    root = Node(a[0])
    queue = [root]
    i = 1
    for node in queue:
        if i < len(a) and a[i] != -1:
            node.left = Node(a[i])
            queue.append(node.left)
        i += 1
        if i < len(a) and a[i] != -1:
            node.right = Node(a[i])
            queue.append(node.right)
        i += 1
    return root


def scan(root):
    # parent number of every node (0 for the top), and the numbers from the top downwards
    up = {root.val: 0}
    queue = [root]
    for node in queue:
        for child in (node.left, node.right):
            if child is not None:
                up[child.val] = node.val
                queue.append(child)
    return up, [node.val for node in queue]


def links(up, order):
    # the numbers directly joined to every number
    near = {v: [] for v in order}
    for v in order[1:]:
        near[v].append(up[v])
        near[up[v]].append(v)
    return near


def search(near, start):
    # distances from start, and the last node reached
    far = {start: 0}
    queue = [start]
    for v in queue:
        for w in near[v]:
            if w not in far:
                far[w] = far[v] + 1
                queue.append(w)
    return far, queue[-1]


def hear_times(root, starts):
    # Return, for every start node, the distance to the node farthest from it.
    up, order = scan(root)
    near = links(up, order)
    _, first_end = search(near, order[0])
    from_first, second_end = search(near, first_end)
    from_second, _ = search(near, second_end)
    answer = []
    # walk to one middle tower of the longest path, then half of the path rounded up
    length = from_first[second_end]
    middle = second_end
    while from_first[middle] > length // 2:
        middle = next(w for w in near[middle] if from_first[w] < from_first[middle])
    from_middle, _ = search(near, middle)
    for s in starts:
        answer.append(from_middle[s] + (length + 1) // 2)
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m = data[0]
    root = build(data[1:m + 1])
    rest = data[m + 1:]
    print(*hear_times(root, rest[1:1 + rest[0]]))


main()

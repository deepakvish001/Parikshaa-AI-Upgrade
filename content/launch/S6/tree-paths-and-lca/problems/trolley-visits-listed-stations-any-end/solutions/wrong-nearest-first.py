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


def shortest_ride(root, s, wanted):
    # Return the length of the shortest walk from s that visits all wanted nodes and may end anywhere.
    near = links(*scan(root))
    back = {s: 0}
    far = {s: 0}
    queue = [s]
    for v in queue:
        for w in near[v]:
            if w not in far:
                far[w] = far[v] + 1
                back[w] = v
                queue.append(w)
    left, at, ridden = set(wanted), s, 0
    while left:
        seen, ring, steps = {at}, [at], 0
        while not left.intersection(ring):
            ring = [w for v in ring for w in near[v] if w not in seen]
            seen.update(ring)
            steps += 1
        at = min(left.intersection(ring))
        left.discard(at)
        ridden += steps
    return ridden
    needed = {s}
    used = 0
    for target in wanted:
        v = target
        while v not in needed:
            needed.add(v)
            used += 1  # viz: mark
            v = back[v]
    return 2 * used - max(far[v] for v in wanted)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m = data[0]
    root = build(data[1:m + 1])
    rest = data[m + 1:]
    print(shortest_ride(root, rest[0], rest[2:2 + rest[1]]))


main()

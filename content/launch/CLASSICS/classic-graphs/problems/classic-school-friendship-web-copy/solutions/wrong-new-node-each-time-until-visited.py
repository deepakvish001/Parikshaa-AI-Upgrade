import sys


class Node:
    def __init__(self, val):
        self.val = val
        self.neighbors = []

    def __repr__(self):
        return str(self.val)


def clone_graph(node):
    # Return the copy of this node; every node reachable from it must be copied.
    copies = {node.val: Node(node.val)}
    order = [node]
    done = set()
    for old in order:
        here = old.val
        if here in done:
            continue
        done.add(here)
        for friend in old.neighbors:
            if friend.val not in done:
                copies[friend.val] = Node(friend.val)
                order.append(friend)
                copies[here].neighbors.append(copies[friend.val])
                copies[friend.val].neighbors.append(copies[here])
    return copies[node.val]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    nodes = [Node(i) for i in range(n + 1)]
    for k in range(m):
        a, b = int(data[2 + 2 * k]), int(data[3 + 2 * k])
        nodes[a].neighbors.append(nodes[b])
        nodes[b].neighbors.append(nodes[a])
    copy = clone_graph(nodes[1])
    originals = {id(x) for x in nodes}
    found = {}
    order = [copy]
    good = copy is not None and id(copy) not in originals and copy.val == 1
    if good:
        found[1] = copy
    for x in order:
        if not good:
            break
        for y in x.neighbors:
            if y is None or id(y) in originals or not 1 <= y.val <= n or found.get(y.val, y) is not y:
                good = False
                break
            if y.val not in found:
                found[y.val] = y
                order.append(y)
    if not good or len(found) != n:
        print("not a deep copy")
        return
    for i in range(1, n + 1):
        print(len(found[i].neighbors), *sorted(y.val for y in found[i].neighbors))


main()

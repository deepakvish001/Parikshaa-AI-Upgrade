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


def exists(root, want):
    found, stack = False, [(root, "")]
    while stack:
        node, name = stack.pop()
        if name == want:
            found = True
        if node.left:
            stack.append((node.left, name + "L"))
        if node.right:
            stack.append((node.right, name + "R"))
    return found


def solve(root):
    flip = str.maketrans("LR", "RL")
    missing, stack = 0, [(root, "")]
    while stack:
        node, name = stack.pop()
        if not exists(root, name.translate(flip)):
            missing += 1
        if node.left:
            stack.append((node.left, name + "L"))
        if node.right:
            stack.append((node.right, name + "R"))
    return missing


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    print(solve(build([int(v) for v in data[1:m + 1]])))


sys.setrecursionlimit(30000)
main()

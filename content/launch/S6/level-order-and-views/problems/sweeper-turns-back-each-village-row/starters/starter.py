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


def sweep_order(root):
    # Return the corners in sweeping order: row 0, then row 1 right to left, row 2 left to right, and so on.
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


main()

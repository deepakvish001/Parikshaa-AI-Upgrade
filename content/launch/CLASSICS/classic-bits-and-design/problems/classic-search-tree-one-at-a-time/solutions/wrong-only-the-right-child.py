import sys


def push_left(node, stack, left):
    while node:
        stack.append(node)  # viz: push
        node = left[node]


class BookCursor:
    def __init__(self, value, left, right):
        # Node i has number value[i] and children left[i], right[i] (0 = none). Root is 1.
        self.value, self.left, self.right = value, left, right
        self.stack = []
        push_left(1, self.stack, left)

    def has_next(self):
        return len(self.stack) > 0

    def next(self):
        if not self.stack:
            return -1
        node = self.stack.pop()
        if self.right[node]:
            self.stack.append(self.right[node])
        return self.value[node]


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    value = [0] + [int(x) for x in data[2:2 + 3 * n:3]]
    left = [0] + [int(x) for x in data[3:2 + 3 * n:3]]
    right = [0] + [int(x) for x in data[4:2 + 3 * n:3]]
    cursor = BookCursor(value, left, right)
    out = []
    for op in data[2 + 3 * n:2 + 3 * n + q]:
        if op == "h":
            out.append(1 if cursor.has_next() else 0)
        else:
            out.append(cursor.next())
    print(*out, sep="\n")


main()

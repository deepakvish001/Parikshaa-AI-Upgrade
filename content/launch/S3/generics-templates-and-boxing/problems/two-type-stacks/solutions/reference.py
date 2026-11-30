import sys

out = []


class Stack:
    """One stack class for any kind of item: Python lists hold anything."""

    def __init__(self):
        self.items = []

    def push(self, item):
        self.items.append(item)

    def pop(self):
        return self.items.pop()

    def empty(self):
        return len(self.items) == 0

    def size(self):
        return len(self.items)


def main():
    lines = sys.stdin.buffer.read().split(b"\n")
    q = int(lines[0])
    nums = Stack()
    words = Stack()
    for i in range(1, q + 1):
        parts = lines[i].split()
        op = parts[0]
        if op == b"pushn":
            x = int(parts[1])
            nums.push(x)   # viz: pushn
        elif op == b"pushw":
            s = parts[1].decode()
            words.push(s)   # viz: pushw
        elif op == b"popn":
            out.append("EMPTY" if nums.empty() else str(nums.pop()))   # viz: popn
        elif op == b"popw":
            out.append("EMPTY" if words.empty() else words.pop())   # viz: popw
        else:
            out.append(f"{nums.size()} {words.size()}")   # viz: sizes
    sys.stdout.write("\n".join(out) + "\n")


main()

import sys

out = []


class Stack:
    """Bug: keeps the top at index 0, so every push and pop shifts all the other items by 1."""

    def __init__(self):
        self.items = []

    def push(self, item):
        self.items.append(None)
        for j in range(len(self.items) - 1, 0, -1):
            self.items[j] = self.items[j - 1]
        self.items[0] = item

    def pop(self):
        top = self.items[0]
        for j in range(len(self.items) - 1):
            self.items[j] = self.items[j + 1]
        self.items.pop()
        return top

    def empty(self):
        return len(self.items) == 0

    def size(self):
        return len(self.items)


lines = sys.stdin.buffer.read().split(b"\n")
q = int(lines[0])
nums, words = Stack(), Stack()
for i in range(1, q + 1):
    parts = lines[i].split()
    op = parts[0]
    if op == b"pushn":
        nums.push(int(parts[1]))
    elif op == b"pushw":
        words.push(parts[1].decode())
    elif op == b"popn":
        out.append("EMPTY" if nums.empty() else str(nums.pop()))
    elif op == b"popw":
        out.append("EMPTY" if words.empty() else words.pop())
    else:
        out.append(f"{nums.size()} {words.size()}")
sys.stdout.write("\n".join(out) + "\n")

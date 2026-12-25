import sys
from collections import deque


class MessQueue(deque):
    # The only tool you may use: push, pop, front and size.
    def push(self, x):
        self.append(x)

    def pop(self):
        return self.popleft()

    def front(self):
        return self[0]

    def size(self):
        return len(self)


class MyStack:
    def __init__(self):
        self.q = MessQueue()

    def push(self, x):
        # TODO: your code here
        pass

    def pop(self):
        # TODO: your code here
        return -1

    def top(self):
        # TODO: your code here
        return -1

    def empty(self):
        # TODO: your code here
        return True


def main():
    data = sys.stdin.read().split()
    stack = MyStack()
    out = []
    i = 1
    for _ in range(int(data[0])):
        word = data[i]
        i += 1
        if word == "push":
            stack.push(int(data[i]))
            i += 1
        elif word == "pop":
            out.append(str(stack.pop()))
        elif word == "top":
            out.append(str(stack.top()))
        else:
            out.append("yes" if stack.empty() else "no")
    print("\n".join(out))


main()

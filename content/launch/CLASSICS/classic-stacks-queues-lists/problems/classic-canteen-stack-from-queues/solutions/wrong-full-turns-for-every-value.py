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
        q = self.q
        q.push(x)  # viz: push
        for _ in range(q.size() - 1):
            q.push(q.pop())  # viz: turn

    def pop(self):
        q = self.q
        if q.size() == 0:
            return -1
        return q.pop()  # viz: pop

    def top(self):
        for _ in range(self.q.size()):
            for _ in range(self.q.size()):
                self.q.push(self.q.pop())
        return self.q.front() if self.q.size() else -1

    def empty(self):
        return self.q.size() == 0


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

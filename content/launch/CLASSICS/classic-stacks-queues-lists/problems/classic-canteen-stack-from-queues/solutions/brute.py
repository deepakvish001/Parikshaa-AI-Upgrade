import sys


class MessQueue:
    def __init__(self):
        self.items = deque()

    def push(self, x):
        self.items.append(x)

    def pop(self):
        return self.items.popleft()

    def size(self):
        return len(self.items)


def main():
    data = sys.stdin.read().split()
    main_q = MessQueue()
    out = []
    i = 1
    for _ in range(int(data[0])):
        word = data[i]
        i += 1
        if word == "push":
            main_q.push(int(data[i]))
            i += 1
        elif word == "empty":
            out.append("yes" if main_q.size() == 0 else "no")
        elif main_q.size() == 0:
            out.append("-1")
        else:
            spare = MessQueue()
            while main_q.size() > 1:
                spare.push(main_q.pop())
            last = main_q.pop()
            out.append(str(last))
            if word == "top":
                spare.push(last)
            main_q = spare
    print("\n".join(out))


from collections import deque
main()

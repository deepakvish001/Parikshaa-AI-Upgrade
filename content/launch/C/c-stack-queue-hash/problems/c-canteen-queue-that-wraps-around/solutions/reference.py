import sys
from collections import deque


def main():
    d = sys.stdin.read().split()
    cap, m = int(d[0]), int(d[1])
    line = deque()
    head = 0
    i = 2
    for _ in range(m):
        op = d[i]
        i += 1
        if op == "3":
            if line:
                print(line.popleft())
                head = (head + 1) % cap
            else:
                print("empty")
            continue
        r = d[i]
        i += 1
        if len(line) == cap:
            print(-1)
        elif op == "1":
            print((head + len(line)) % cap)
            line.append(r)
        else:
            head = (head - 1) % cap
            line.appendleft(r)
            print(head)
    print(head, len(line))
    print(" ".join(line) if line else "empty")


main()

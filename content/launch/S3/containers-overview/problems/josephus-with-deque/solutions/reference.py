import sys
from collections import deque

out = []


def main():
    n, k = map(int, sys.stdin.buffer.read().split())
    # The circle is a deque: the front is the child who is counted next.
    circle = deque(range(1, n + 1))
    while circle:
        for _ in range(k - 1):
            child = circle.popleft()
            circle.append(child)   # viz: pass
        child = circle.popleft()
        out.append(str(child))   # viz: leave
    sys.stdout.write(" ".join(out) + "\n")


main()

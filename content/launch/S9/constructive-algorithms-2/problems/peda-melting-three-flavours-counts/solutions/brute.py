import sys
from collections import deque


def main():
    a, b, c, x, y, z = map(int, sys.stdin.read().split())
    start, goal = (a, b, c), (x, y, z)
    came = {start: None}
    queue = deque([start])
    while queue and goal not in came:
        u = queue.popleft()
        for i, ch in enumerate("KPC"):
            v = [u[0] - 1, u[1] - 1, u[2] - 1]
            v[i] = u[i] + 2
            v = tuple(v)
            if min(v) >= 0 and v not in came:
                came[v] = (u, ch)
                queue.append(v)
    if goal not in came:
        print(-1)
        return
    out = []
    at = goal
    while came[at] is not None:
        at, ch = came[at]
        out.append(ch)
    print(len(out))
    if out:
        print("".join(reversed(out)))


main()

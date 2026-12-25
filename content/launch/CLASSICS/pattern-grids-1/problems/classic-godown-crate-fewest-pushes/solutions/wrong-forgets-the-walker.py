import sys
from collections import deque


def fewest_pushes(grid):
    # grid is a list of equal-length strings. Return the fewest pushes, or -1.
    width = len(grid[0]) + 2
    text = "#" * width + "".join("#" + row + "#" for row in grid) + "#" * width
    goal = text.index("T")
    steps = (-width, width, -1, 1)
    seen = set()
    queue = deque([(text.index("B"), text.index("S"), 0)])
    while queue:
        crate, man, pushes = queue.popleft()  # viz: take
        reach = bytearray(len(text))
        reach[man] = 1
        stack = [man]
        while stack:
            at = stack.pop()
            for d in steps:
                to = at + d
                if not reach[to] and text[to] != "#" and to != crate:
                    reach[to] = 1
                    stack.append(to)
        for d in steps:
            to = crate + d
            if text[crate - d] != "#" and text[to] != "#" and (to, d) not in seen:
                if to == goal:
                    return pushes + 1  # viz: goal
                seen.add((to, d))
                queue.append((to, crate, pushes + 1))  # viz: push
    return -1


def main():
    data = sys.stdin.read().split()
    print(fewest_pushes(data[2:]))


main()

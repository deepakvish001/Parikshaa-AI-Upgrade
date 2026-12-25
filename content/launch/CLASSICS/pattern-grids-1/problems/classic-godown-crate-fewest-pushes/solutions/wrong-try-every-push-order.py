import sys


sys.setrecursionlimit(20000)


def main():
    data = sys.stdin.read().split()
    grid = data[2:]
    width = len(grid[0]) + 2
    text = "#" * width + "".join("#" + row + "#" for row in grid) + "#" * width
    goal = text.index("T")
    steps = (-width, width, -1, 1)
    path = set()
    best = [10**9]

    def walk(crate, man, pushes):
        if crate == goal:
            best[0] = min(best[0], pushes)
            return
        reach = {man}
        stack = [man]
        while stack:
            at = stack.pop()
            for d in steps:
                to = at + d
                if to not in reach and text[to] != "#" and to != crate:
                    reach.add(to)
                    stack.append(to)
        for d in steps:
            to = crate + d
            if crate - d in reach and text[to] != "#" and (to, d) not in path:
                path.add((to, d))
                walk(to, crate, pushes + 1)
                path.remove((to, d))

    walk(text.index("B"), text.index("S"), 0)
    print(best[0] if best[0] < 10**9 else -1)


main()

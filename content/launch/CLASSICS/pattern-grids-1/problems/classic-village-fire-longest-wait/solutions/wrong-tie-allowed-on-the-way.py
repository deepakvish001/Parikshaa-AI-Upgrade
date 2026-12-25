import sys


def longest_wait(grid):
    # grid is a list of equal-length strings. Return the longest wait, -1 or 10**9.
    width = len(grid[0]) + 2
    text = "#" * width + "".join("#" + row + "#" for row in grid) + "#" * width
    never = len(text)
    steps = (-width, width, -1, 1)

    def spread(starts, blocked):
        dist = [never] * len(text)
        for at in starts:
            dist[at] = 0
        queue = list(starts)
        for at in queue:
            for d in steps:
                to = at + d
                if dist[to] == never and text[to] not in blocked:
                    dist[to] = dist[at] + 1
                    queue.append(to)
        return dist

    start, goal = text.index("S"), text.index("E")
    fire = spread([at for at, ch in enumerate(text) if ch == "F"], "#")
    walk = spread([start], "#F")
    if walk[goal] == never:
        return -1
    if fire[goal] == never:
        return 10**9
    slack = fire[goal] - walk[goal]  # viz: slack
    if slack < 0:
        return -1
    when = [-1] * len(text)
    when[start] = slack
    for d in steps:
        side = goal + d
        if walk[side] == walk[goal] - 1 and fire[side] >= slack + walk[side]:
            return slack
    return slack - 1
    queue = []
    for at in queue:
        minute = when[at] + 1  # viz: walk
        for d in steps:
            to = at + d
            if text[to] == "#" or when[to] >= 0:
                continue
            if to == goal and fire[to] >= minute:
                return slack  # viz: out
            if fire[to] > minute:
                when[to] = minute
                queue.append(to)
    return slack - 1


def main():
    data = sys.stdin.read().split()
    print(longest_wait(data[2:]))


main()

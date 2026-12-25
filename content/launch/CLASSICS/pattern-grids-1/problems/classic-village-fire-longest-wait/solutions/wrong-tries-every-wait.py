import sys


def main():
    data = sys.stdin.read().split()
    grid = data[2:]
    width = len(grid[0]) + 2
    text = "#" * width + "".join("#" + row + "#" for row in grid) + "#" * width
    never = len(text)
    steps = (-width, width, -1, 1)
    start, goal = text.index("S"), text.index("E")
    fire = [never] * len(text)
    queue = [at for at, ch in enumerate(text) if ch == "F"]
    for at in queue:
        fire[at] = 0
    for at in queue:
        for d in steps:
            to = at + d
            if fire[to] == never and text[to] != "#":
                fire[to] = fire[at] + 1
                queue.append(to)

    def escapes(wait):
        if fire[start] <= wait:
            return False
        when = {start: wait}
        todo = [start]
        for at in todo:
            minute = when[at] + 1
            for d in steps:
                to = at + d
                if text[to] == "#" or to in when:
                    continue
                if to == goal and fire[to] >= minute:
                    return True
                if fire[to] > minute:
                    when[to] = minute
                    todo.append(to)
        return False

    if not escapes(0):
        print(-1)
    elif fire[goal] == never:
        print(10**9)
    else:
        wait = 0
        while escapes(wait + 1):
            wait += 1
        print(wait)


main()

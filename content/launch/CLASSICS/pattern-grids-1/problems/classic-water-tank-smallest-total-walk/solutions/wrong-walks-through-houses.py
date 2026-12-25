import sys


def tank_walk(grid):
    # grid is a list of equal-length strings. Return the smallest sum, or -1.
    width = len(grid[0]) + 2
    text = "#" * width + "".join("#" + row + "#" for row in grid) + "#" * width
    steps = (-width, width, -1, 1)
    total = [0] * len(text)
    reached = [0] * len(text)
    houses = [at for at, ch in enumerate(text) if ch == "H"]
    for house in houses:
        seen = bytearray(len(text))
        layer = [house]  # viz: house
        steps_taken = 0
        while layer:
            steps_taken += 1
            following = []
            for at in layer:
                for d in steps:
                    to = at + d
                    if not seen[to] and text[to] != "#" and to != house:
                        seen[to] = 1
                        total[to] += steps_taken
                        reached[to] += 1
                        following.append(to)
            layer = following
    best = -1
    for at in range(len(text)):
        if text[at] == "." and reached[at] == len(houses) and (best < 0 or total[at] < best):
            best = total[at]  # viz: best
    return best


def main():
    data = sys.stdin.read().split()
    print(tank_walk(data[2:]))


main()

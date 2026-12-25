import sys


def click_sort(scenes, clicks):
    last = []
    seen = set()
    for column, direction in reversed(clicks):
        if column not in seen:
            seen.add(column)
            last.append((column, direction))
    board = list(scenes)
    for column, direction in reversed(last):
        at = {"place": 1, "cast": 2, "minutes": 3}[column]
        board.sort(key=lambda s: s[at])
        if direction == "down":
            board.reverse()
    return [s[0] for s in board]


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    scenes = []
    for i in range(n):
        number, place, cast, minutes = data[2 + 4 * i:6 + 4 * i]
        scenes.append((int(number), place, int(cast), int(minutes)))
    rest = data[2 + 4 * n:]
    clicks = [(rest[2 * i], rest[2 * i + 1]) for i in range(q)]
    print(*click_sort(scenes, clicks))


main()

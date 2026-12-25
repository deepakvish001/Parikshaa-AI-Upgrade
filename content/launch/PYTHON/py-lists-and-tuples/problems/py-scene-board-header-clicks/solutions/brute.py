import sys


def click_sort(scenes, clicks):
    board = list(scenes)
    for column, direction in clicks:
        at = {"place": 1, "cast": 2, "minutes": 3}[column]
        fresh = []
        for scene in board:
            pos = 0
            while pos < len(fresh):
                other = fresh[pos][at]
                if direction == "up" and other > scene[at]:
                    break
                if direction == "down" and other < scene[at]:
                    break
                pos += 1
            fresh.insert(pos, scene)
        board = fresh
    return [scene[0] for scene in board]


data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
scenes = []
for i in range(n):
    number, place, cast, minutes = data[2 + 4 * i:6 + 4 * i]
    scenes.append((int(number), place, int(cast), int(minutes)))
rest = data[2 + 4 * n:]
clicks = [(rest[2 * i], rest[2 * i + 1]) for i in range(q)]
print(*click_sort(scenes, clicks))

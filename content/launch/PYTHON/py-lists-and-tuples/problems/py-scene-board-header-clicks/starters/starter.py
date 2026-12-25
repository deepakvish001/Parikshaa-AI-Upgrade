import sys


def click_sort(scenes, clicks):
    pass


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

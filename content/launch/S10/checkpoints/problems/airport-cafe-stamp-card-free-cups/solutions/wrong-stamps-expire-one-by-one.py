import sys


def free_cups(t, k, d):
    # t holds the visit days in order. Return how many cups are free.
    free = 0
    opened = 0
    stamps = 0
    recent = []
    for day in t:
        recent = [x for x in recent[-k:] if day - x < d]
        if len(recent) == k:
            free += 1
            recent = []
        else:
            recent.append(day)
    return free
    for i, day in enumerate(t):
        if stamps and day - opened >= d:
            stamps = 0
        if stamps == k:
            free += 1
            stamps = 0
        else:
            if stamps == 0:
                opened = day
            stamps += 1  # viz: cup
    return free


def main():
    data = sys.stdin.read().split()
    k, d = int(data[1]), int(data[2])
    t = [int(v) for v in data[3:]]
    print(free_cups(t, k, d))


main()

import sys


def heard_posts(length, speakers):
    # speakers is a list of (x, y, r). Return the number of milestones 0..length that hear one.
    spans = []
    for x, y, r in speakers:
        room = r * r - y * y
        if room < 0:
            continue
        half = isqrt(room)
        low, high = max(0, x - half), min(length, x + half)
        if low <= high:
            spans.append((low, high))
    spans.sort()
    total, done = 0, -1
    for low, high in spans:
        if high > done:
            total += high - max(low - 1, done)  # viz: add
            done = high
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    speakers = [tuple(data[i:i + 3]) for i in range(2, len(data), 3)]
    print(heard_posts(data[1], speakers))


from math import isqrt

main()

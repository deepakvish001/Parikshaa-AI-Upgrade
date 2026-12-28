import sys
import numpy as np


def find_pair(n, room, ask):
    group = np.array_split(np.arange(1, n + 1), 4)
    for p, q in ((0, 1), (2, 3), (0, 2), (0, 3), (1, 2), (1, 3)):
        both = np.concatenate([group[p], group[q]]).tolist()
        if (p, q) == (1, 3) or ask(both):
            break
    found = []
    low, high = 2, len(both)
    for _ in range(2):
        while low < high:
            mid = (low + high) // 2
            if ask(both[:mid] + found):
                high = mid
            else:
                low = mid + 1
        found.append(both[low - 1])
        low, high = 1, low - 1
    return found


def make_ask(n, a, b):
    room = n // 2 + 1
    left = 2 * (n - 1).bit_length() + 3

    def ask(changes):
        nonlocal left
        loaded = set(int(c) for c in changes)
        if len(loaded) > room:
            print("Too many changes")
            sys.exit(0)
        if left == 0:
            print("Too many questions")
            sys.exit(0)
        left -= 1
        return a in loaded and b in loaded

    return room, ask


def main():
    data = sys.stdin.read().split()
    for k in range(int(data[0])):
        n, a, b = (int(z) for z in data[1 + 3 * k:4 + 3 * k])
        room, ask = make_ask(n, a, b)
        pair = sorted(int(c) for c in find_pair(n, room, ask))
        print(*pair)


main()

import sys


def first_bad(m, seen, t):
    low, high, found = 0, 10**6 + 1, False
    for i, x in enumerate(seen):
        if found or not low < x < high:  # viz: note
            return i + 1
        if x < t:
            low, high = x, 10**6 + 1
        elif x > t:
            low, high = 0, x
        else:
            found = True
    return 0


def main():
    data = sys.stdin.read().split()
    m, t = int(data[0]), int(data[1])
    seen = [int(x) for x in data[2:2 + m]]
    print(first_bad(m, seen, t))


main()

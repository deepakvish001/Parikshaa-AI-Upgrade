import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n = data[0]
    pairs = 0
    seen = {}

    def ends(room, left):
        key = (room, left)
        if key not in seen:
            found = set()
            if not any(left):
                found.add(room)
            for door, other in ((room, (room + 1) % n), ((room - 1) % n, (room - 1) % n)):
                if left[door]:
                    less = left[:door] + (left[door] - 1,) + left[door + 1:]
                    found |= ends(other, less)
            seen[key] = found
        return seen[key]

    for room in range(n):
        pairs += len(ends(room, tuple(data[1:])))
    print(pairs)


main()

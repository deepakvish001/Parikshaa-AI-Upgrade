import sys


def parcels_at_bottom(r, c, top, flap):
    # flap[i * c + j] is the list of the box in row i, column j (from 0). Return c counts.
    now = list(top)
    for i in range(r):
        below = [0] * c
        for j in range(c):
            x = now[j]
            if x == 0:
                continue
            ways = flap[i * c + j]
            share, extra = divmod(x, len(ways))
            for k, way in enumerate(ways):
                to = j
                if way == "L" and j > 0:
                    to = j - 1
                elif way == "R" and j < c - 1:
                    to = j + 1
                below[to] += share + (1 if k < extra else 0)  # viz: split
        now = below
    return now


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    top = [int(x) for x in data[2:2 + c]]
    flap = data[2 + c:]
    print(*parcels_at_bottom(r, c, top, flap))


main()

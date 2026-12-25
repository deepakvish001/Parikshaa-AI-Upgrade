import sys


def main():
    data = sys.stdin.read().split()
    R, C, q = map(int, data[:3])
    seats = []
    d = 0
    while len(seats) < R * C:
        top, left, bottom, right = d, d, R - 1 - d, C - 1 - d
        inside = lambda r, c: top <= r <= bottom and left <= c <= right
        if d % 2 == 0:
            dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]
        else:
            dirs = [(1, 0), (0, 1), (-1, 0), (0, -1)]
        if top == bottom:
            dirs = [(0, 1)]
        elif left == right:
            dirs = [(1, 0)]
        r, c = top, left
        seen = {(r, c)}
        seats.append((r, c))
        for dr, dc in dirs:
            while inside(r + dr, c + dc) and (r + dr, c + dc) not in seen:
                r, c = r + dr, c + dc
                seen.add((r, c))
                seats.append((r, c))
        d += 1
    for x in data[3:]:
        r, c = seats[int(x) - 1]
        print(r + 1, c + 1)


main()

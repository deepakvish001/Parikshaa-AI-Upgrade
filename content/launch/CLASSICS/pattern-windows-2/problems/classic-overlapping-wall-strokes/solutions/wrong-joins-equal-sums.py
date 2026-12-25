import sys


def paint_pieces(strokes):
    # strokes is a list of (start, end, colour). Return a list of (left, right, sum).
    change = {}
    for start, end, colour in strokes:
        change[start] = change.get(start, 0) + colour
        change[end] = change.get(end, 0) - colour
    done = []
    total = 0
    last = 0
    for point in sorted(change):
        if total > 0:
            if done and done[-1][1] == last and done[-1][2] == total:
                done[-1] = (done[-1][0], point, total)
            else:
                done.append((last, point, total))
        total += change[point]  # viz: sweep
        last = point
    return done


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    strokes = [(int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])) for i in range(n)]
    pieces = paint_pieces(strokes)
    print(len(pieces))
    for piece in pieces:
        print(*piece)


main()

import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    w, q = data[0], data[1]
    for t in range(q):
        x, y = data[2 + 2 * t], data[3 + 2 * t]
        rows = (max(x, y) + w - 1) // w
        where = {}
        number = 1
        for row in range(rows):
            columns = list(range(1, w + 1))
            if row % 2 == 1:
                columns.reverse()
            for column in columns:
                where[number] = (row, column)
                number += 1
        start, goal = where[x], where[y]
        steps = {start: 0}
        queue = [start]
        for row, column in queue:
            near = [(row, column - 1), (row, column + 1)]
            if column == 0 or column == w + 1:
                near += [(row - 1, column), (row + 1, column)]
            for r, c in near:
                if 0 <= r < rows and 0 <= c <= w + 1 and (r, c) not in steps:
                    steps[(r, c)] = steps[(row, column)] + 1
                    queue.append((r, c))
        print(steps[goal])


main()

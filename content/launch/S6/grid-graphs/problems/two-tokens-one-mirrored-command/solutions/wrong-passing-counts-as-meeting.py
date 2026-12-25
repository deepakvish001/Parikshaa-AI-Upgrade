import sys


def meet_moves(rows):
    # rows is a list of n strings of . # A B. Return the fewest commands, or -1.
    n, m = len(rows), len(rows[0])
    cells = "".join(rows)
    size = n * m
    step = []
    for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        table = []
        for v in range(size):
            a, b = v // m + dr, v % m + dc
            if 0 <= a < n and 0 <= b < m and cells[a * m + b] != "#":
                table.append(a * m + b)
            else:
                table.append(v)
        step.append(table)
    moves = [(step[0], step[0]), (step[1], step[1]), (step[2], step[3]), (step[3], step[2])]
    dist = [-1] * (size * size)
    start = cells.index("A") * size + cells.index("B")
    dist[start] = 0
    queue = [start]
    for state in queue:
        a, b = divmod(state, size)
        for white, black in moves:
            x, y = white[a], black[b]
            # passing through each other is counted as meeting
            if x == y or (x == b and y == a):
                return dist[state] + 1
            nxt = x * size + y
            if dist[nxt] < 0:
                dist[nxt] = dist[state] + 1
                queue.append(nxt)  # viz: pair
    return -1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(meet_moves(data[2:2 + n]))


main()

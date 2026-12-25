import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    start = tuple(int(x) for x in data[1:])
    goal = tuple(range(1, n + 1))
    back = {start: None}
    queue = [start]
    for row in queue:
        if row == goal:
            break
        for i in range(n):
            for j in range(i + 1, n):
                if (row[i] + row[j]) % 2 == 1:
                    new = list(row)
                    new[i], new[j] = new[j], new[i]
                    new = tuple(new)
                    if new not in back:
                        back[new] = (row, i + 1, j + 1)
                        queue.append(new)
    path = []
    row = goal
    while back[row] is not None:
        row, i, j = back[row]
        path.append((i, j))
    print(len(path))
    for i, j in reversed(path):
        print(i, j)


main()

import sys


def main():
    a, b, c, x, y, z = map(int, sys.stdin.read().split())
    start, goal = (a, b, c), (x, y, z)
    path = {start: ""}
    todo = [start]
    for state in todo:
        for i, name in enumerate("ABC"):
            if all(state[j] for j in range(3) if j != i):
                nxt = tuple(state[j] + (2 if j == i else -1) for j in range(3))
                if nxt not in path:
                    path[nxt] = path[state] + name
                    todo.append(nxt)
    if goal not in path:
        print(-1)
        return
    moves = path[goal]
    print(len(moves))
    if moves:
        print(moves)


main()

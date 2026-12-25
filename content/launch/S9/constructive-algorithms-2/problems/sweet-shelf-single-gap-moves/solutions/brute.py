import sys
from collections import deque


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    start = tuple(data[1:])
    goal = tuple(range(1, n)) + (0,)
    came = {start: None}
    queue = deque([start])
    while goal not in came:
        state = queue.popleft()
        gap = state.index(0)
        for i in range(n):
            if i == gap:
                continue
            nxt = list(state)
            nxt[gap], nxt[i] = nxt[i], 0
            nxt = tuple(nxt)
            if nxt not in came:
                came[nxt] = (state, i + 1)
                queue.append(nxt)
    moves = []
    at = goal
    while came[at] is not None:
        at, place = came[at]
        moves.append(place)
    print(len(moves))
    if moves:
        print(*reversed(moves))


main()

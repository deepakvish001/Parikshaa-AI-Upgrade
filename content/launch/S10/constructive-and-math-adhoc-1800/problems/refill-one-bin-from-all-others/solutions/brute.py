import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k = data[0]
    start = tuple(data[1:k + 1])
    goal = tuple(data[k + 1:])
    back = {start: None}
    queue = [start]
    for state in queue:
        if state == goal:
            break
        for pick in range(k):
            if all(state[i] >= 1 for i in range(k) if i != pick):
                new = tuple(state[i] + k - 1 if i == pick else state[i] - 1 for i in range(k))
                if new not in back:
                    back[new] = (state, pick + 1)
                    queue.append(new)
    if goal not in back:
        print(-1)
        return
    path = []
    state = goal
    while back[state] is not None:
        state, pick = back[state]
        path.append(pick)
    print(len(path))
    if path:
        print(*reversed(path))


main()

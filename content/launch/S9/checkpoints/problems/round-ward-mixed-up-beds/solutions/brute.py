import sys


def main():
    from collections import deque
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    start = tuple(data[1:])
    goal = tuple(range(1, n + 1))
    best = {start: 0}
    queue = deque([start])
    while queue:
        state = queue.popleft()
        if state == goal:
            print(best[state])
            return
        for step, cost in ((2, 0), (1, 1)):
            for i in range(n):
                j = (i + step) % n
                nxt = list(state)
                nxt[i], nxt[j] = nxt[j], nxt[i]
                nxt = tuple(nxt)
                d = best[state] + cost
                if nxt not in best or d < best[nxt]:
                    best[nxt] = d
                    if cost:
                        queue.append(nxt)
                    else:
                        queue.appendleft(nxt)


main()

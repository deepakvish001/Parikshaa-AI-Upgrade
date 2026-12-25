import sys


def main():
    from collections import deque

    data = [int(v) for v in sys.stdin.read().split()]
    n, m = data[0], data[1]
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        a, b = data[2 + 2 * i], data[3 + 2 * i]
        near[a].append(b)
        near[b].append(a)
    bit = {room: 1 << i for i, room in enumerate(data[2 * n:2 * n + m])}
    goal = (1 << m) - 1
    start = (1, bit.get(1, 0), 0)
    best = {start: 0}
    queue = deque([start])
    while queue:
        state = queue.popleft()
        room, seen, used = state
        d = best[state]
        if seen == goal:
            print(d)
            return
        if not used:
            jump = (1, seen, 1)
            if d < best.get(jump, 10**9):
                best[jump] = d
                queue.appendleft(jump)
        for other in near[room]:
            after = (other, seen | bit.get(other, 0), used)
            if d + 1 < best.get(after, 10**9):
                best[after] = d + 1
                queue.append(after)


main()

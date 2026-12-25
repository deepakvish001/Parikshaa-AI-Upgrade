import sys
from collections import deque


def fewest_chips(n, m, t, a, b):
    # Arrow i goes from a[i] to b[i]. Return the list of the n answers.
    out_of = [[] for _ in range(n + 1)]
    into = [[] for _ in range(n + 1)]
    for x, y in zip(a, b):
        out_of[x].append(y)
        into[y].append(x)
    hopeless = t + 1
    need = [hopeless] * (n + 1)
    need[n] = 0
    told = [hopeless] * (n + 1)  # the need that the squares before already know
    low = [hopeless] * (n + 1)
    high = [hopeless] * (n + 1)
    at_high = [len(ways) for ways in out_of]
    queue = deque([n])
    waiting = [False] * (n + 1)
    while queue:
        to = queue.popleft()
        waiting[to] = False
        old, told[to] = told[to], need[to]  # viz: take
        new = told[to]
        for square in into[to]:
            if square == n:
                continue
            if new < low[square]:
                low[square] = new
            if old == high[square]:
                at_high[square] -= 1
                if at_high[square] == 0:
                    ahead = [told[v] for v in out_of[square]]
                    high[square] = max(ahead)
                    at_high[square] = ahead.count(high[square])
            chips = (low[square] + high[square]) // 2
            if chips < need[square]:
                need[square] = chips
                if not waiting[square]:
                    waiting[square] = True
                    queue.append(square)
    return [x if x <= t else -1 for x in need[1:]]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, t = data[:3]
    print(*fewest_chips(n, m, t, data[3::2], data[4::2]))


main()

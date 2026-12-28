import sys


def solve(mins, needs, lines):
    n = len(mins)
    can = set()
    grew = True
    while grew:
        grew = False
        for j in range(n):
            if j not in can and all(a in can for a, b in needs if b == j):
                can.add(j)
                grew = True
    if len(can) < n:
        return [j for j in range(n) if j not in can], -1, -1
    tail = list(mins)
    for _ in range(n):
        for a, b in needs:
            tail[a] = max(tail[a], mins[a] + tail[b])
    start = [None] * n
    now = 0
    while None in start:
        ended = [s is not None and s + d <= now for s, d in zip(start, mins)]
        busy = sum(1 for s, e in zip(start, ended) if s is not None and not e)
        while busy < lines:
            best = None
            for j in range(n):
                if start[j] is None and all(ended[a] for a, b in needs if b == j):
                    if best is None or tail[j] > tail[best]:
                        best = j
            if best is None:
                break
            start[best] = now
            busy += 1
        now += 1
    return start, max(s + d for s, d in zip(start, mins)), max(tail)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m, lines = data[at:at + 3]
        at += 3
        mins = data[at:at + n]
        at += n
        needs = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(m)]
        at += 2 * m
        first, finish, chain = solve(mins, needs, lines)
        if finish < 0:
            print("loop", len(first))
        else:
            print("plan", finish, chain)
        print(*first)


main()

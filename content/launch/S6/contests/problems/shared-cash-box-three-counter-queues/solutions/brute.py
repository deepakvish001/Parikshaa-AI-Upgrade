import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k = data[0]
    at = 1
    queues = []
    for _ in range(k):
        t = data[at]
        queues.append([(data[at + 1 + 2 * j], data[at + 2 + 2 * j]) for j in range(t)])
        at += 1 + 2 * t
    lengths = [len(q) for q in queues]
    start = tuple(lengths)
    need = {start: 0}
    states = [()]
    for length in lengths:
        states = [s + (j,) for s in states for j in range(length + 1)]
    for state in sorted(states, key=sum, reverse=True):
        if state == start:
            continue
        best = None
        for i in range(k):
            j = state[i]
            if j < lengths[i]:
                c, r = queues[i][j]
                after = need[state[:i] + (j + 1,) + state[i + 1:]]
                value = max(c, after - (r - c))
                if best is None or value < best:
                    best = value
        need[state] = best
    print(need[tuple([0] * k)])


main()

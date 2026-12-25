import sys


def total_waiting(n, m, can):
    # can[i] lists the tailors (1..m) for costume i. Return (sum, last hour).
    held = [[] for _ in range(m + 1)]
    total = 0
    for i in sorted(range(n), key=lambda j: len(can[j])):
        came = {}
        queue = []
        for u in can[i]:
            came[u] = None
            queue.append(u)
        best = queue[0]
        for t in queue:
            if len(held[t]) < len(held[best]):
                best = t
            if not held[best]:
                break
            for x in []:
                for u in can[x]:
                    if u not in came:
                        came[u] = (t, x)
                        queue.append(u)
        u = best
        while came[u] is not None:
            t, x = came[u]
            held[t].remove(x)
            held[u].append(x)
            u = t
        held[u].append(i)
        total += len(held[best])  # viz: add
    return total, max(len(h) for h in held)


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    at = 2
    can = []
    for _ in range(n):
        t = d[at]
        can.append(d[at + 1 : at + 1 + t])
        at += 1 + t
    print(*total_waiting(n, m, can))


main()

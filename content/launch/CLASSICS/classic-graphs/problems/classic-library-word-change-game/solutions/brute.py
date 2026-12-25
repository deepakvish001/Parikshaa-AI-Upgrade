import sys


def main():
    data = sys.stdin.read().split()
    start, goal = data[0], data[1]
    words = data[3:]
    best = {w: None for w in words}
    for w in words:
        if sum(a != b for a, b in zip(start, w)) <= 1:
            best[w] = 0 if w == start else 1
    changed = True
    while changed:
        changed = False
        for u in words:
            if best[u] is None:
                continue
            for w in words:
                if sum(a != b for a, b in zip(u, w)) == 1 and (best[w] is None or best[w] > best[u] + 1):
                    best[w] = best[u] + 1
                    changed = True
    answer = best.get(goal)
    print(-1 if answer is None else answer)


main()

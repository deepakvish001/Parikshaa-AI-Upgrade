import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, m = data[0], data[1]
    trails = [tuple(data[2 + 3 * i : 5 + 3 * i]) for i in range(m)]
    far = float("inf")

    def distances(gone):
        d = [far] * (n + 1)
        d[n] = 0
        moved = True
        while moved:
            moved = False
            for i, (u, v, w) in enumerate(trails):
                if i != gone:
                    for a, b in ((u, v), (v, u)):
                        if d[b] + w < d[a]:
                            d[a] = d[b] + w
                            moved = True
        return d

    without = [distances(i) for i in range(m)]
    safe = [far] * (n + 1)
    safe[n] = 0
    moved = True
    while moved:
        moved = False
        for i, (u, v, w) in enumerate(trails):
            for a, b in ((u, v), (v, u)):
                # at a he tries trail i: it is open and he goes on, or it is gone and all is known
                worst = max(w + safe[b], without[i][a])
                if worst < safe[a]:
                    safe[a] = worst
                    moved = True
    print(safe[1] if safe[1] < far else -1)


main()

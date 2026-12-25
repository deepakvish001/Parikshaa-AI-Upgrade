import sys
from itertools import permutations


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    near = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        p, s, t = data[3 * i - 5:3 * i - 2]
        near[i].append((p, s, t))
        near[p].append((i, s, t))

    def work(v, source):
        jobs = [(s, t + work(u, v)) for u, s, t in near[v] if u != source]
        best = None
        for order in permutations(jobs):
            clock = last = 0
            for s, rest in order:
                clock += s
                last = max(last, clock + rest)
            best = last if best is None else min(best, last)
        return best

    for v in range(1, n + 1):
        print(work(v, 0))


main()

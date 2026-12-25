import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, E, e = data[:3]
    jobs = [data[3 + 4 * i:7 + 4 * i] for i in range(n)]
    jobs.sort(key=lambda j: j[2])
    best = -1
    for saved in itertools.product(*[range(a - b + 1) for a, b, d, c in jobs]):
        base = time = need = 0
        for (a, b, d, c), s in zip(jobs, saved):
            time += a - s
            base += s * c
            need = max(need, time - d)
        if need <= E:
            cost = base + e * need * (need + 1) // 2
            if best < 0 or cost < best:
                best = cost
    print(best)


import itertools
main()

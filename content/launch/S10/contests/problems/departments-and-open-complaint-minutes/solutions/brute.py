import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, m = data[0], data[1]
    d = data[2:2 + k]
    at = 2 + k
    complaints = []
    for _ in range(m):
        c = data[at]
        complaints.append([x - 1 for x in data[at + 1:at + 1 + c]])
        at += 1 + c
    best = None
    for order in itertools.permutations(range(k)):
        start, end, clock = [0] * k, [0] * k, 0
        for x in order:
            start[x] = clock
            clock += d[x]
            end[x] = clock
        total = 0
        for need in complaints:
            total += max(end[x] for x in need) - min(start[x] for x in need)
        if best is None or total < best:
            best = total
    print(best)


import itertools

main()

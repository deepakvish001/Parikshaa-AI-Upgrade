import sys
from heapq import heappush, heappop


def most_walk_ins(patients):
    # patients is a list of (t, d, b)
    used = 0
    walk = []
    for t, d, b in sorted(patients, key=lambda p: p[1]):
        total = used + t  # viz: add
        used = total
        if b == 0:
            heappush(walk, -t)
        if used > d and b == 0:
            walk.remove(-t)
            used -= t
        if used > d:  # viz: seen
            return -1
    return len(walk)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(most_walk_ins([tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(data[0])]))


main()

import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    people = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    best = None
    for order in permutations(range(n)):
        for cart in range(n):
            clock, last = 0, 0
            for i in order:
                clock += people[i][0]
                walk = 0 if i == cart else people[i][1]
                last = max(last, clock + walk)
            if best is None or last < best:
                best = last
    print(best)


main()

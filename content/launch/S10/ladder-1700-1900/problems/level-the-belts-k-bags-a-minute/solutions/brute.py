import sys
from itertools import combinations


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    start = tuple(sorted(x - min(a) for x in a))
    cap = start[-1] + 1
    seen = {start}
    wave = [start]
    groups = list(combinations(range(n), k))
    minutes = 0
    while wave:
        following = []
        for state in wave:
            if state[-1] == 0:
                print(minutes)
                return
            for group in groups:
                grown = list(state)
                for i in group:
                    grown[i] += 1
                low = min(grown)
                new = tuple(sorted(x - low for x in grown))
                if new[-1] <= cap and new not in seen:
                    seen.add(new)
                    following.append(new)
        wave = following
        minutes += 1
    print(-1)


main()

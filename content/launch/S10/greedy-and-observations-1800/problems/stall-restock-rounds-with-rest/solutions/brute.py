import sys
from itertools import combinations


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[:2]
    start = (tuple(d[2:]), 0)
    seen = {start}
    frontier = [start]
    rounds = 0
    while frontier:
        rounds += 1
        after = []
        for left, last in frontier:
            free = [i for i in range(n) if left[i] and not last >> i & 1]
            take = min(k, len(free))
            for group in combinations(free, take):
                now = list(left)
                mask = 0
                for i in group:
                    now[i] -= 1
                    mask |= 1 << i
                if not any(now):
                    print(rounds)
                    return
                state = (tuple(now), mask)
                if state not in seen:
                    seen.add(state)
                    after.append(state)
            if take:
                for size in range(take):
                    for group in combinations(free, size):
                        now = list(left)
                        mask = 0
                        for i in group:
                            now[i] -= 1
                            mask |= 1 << i
                        state = (tuple(now), mask)
                        if state not in seen:
                            seen.add(state)
                            after.append(state)
            else:
                state = (left, 0)
                if state not in seen:
                    seen.add(state)
                    after.append(state)
        frontier = after


main()

import sys
import heapq


def parking(spots, events):
    # spots[i] is the size of spot i + 1; events are [1, v, s] or [2, v].
    free = [[], [], [], []]
    for number, size in enumerate(spots, 1):
        free[size].append(number)
    where = {}
    answers = []
    for event in events:
        v = event[1]
        if event[0] == 1:
            spot = -1
            fits = [z for z in range(event[2], 4) if free[z]]
            if fits:
                size = min(fits, key=lambda z: free[z][0])
                spot = heapq.heappop(free[size])
                where[v] = (spot, size)
            answers.append(spot)
        elif v in where:
            spot, size = where.pop(v)
            heapq.heappush(free[size], spot)  # viz: give
            answers.append(spot)
        else:
            answers.append(-1)
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    spots = [next(data) for _ in range(n)]
    events = []
    for _ in range(q):
        kind, v = next(data), next(data)
        events.append([kind, v, next(data)] if kind == 1 else [kind, v])
    print("\n".join(map(str, parking(spots, events))))


main()

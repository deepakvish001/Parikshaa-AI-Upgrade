import sys
import heapq


def max_loads(n, cap, loads):
    # cap has n numbers, loads is a list of (l, r) with chambers from 1. Return the number placed.
    starts = [[] for _ in range(n)]
    for l, r in loads:
        starts[l - 1].append((r - l) % n)
    waiting = []
    done = 0
    for step in range(2 * n):
        i = step % n
        for length in starts[i]:
            waiting.append(step + length)
        free = cap[i]
        while free and waiting:
            if waiting.pop() < step:
                continue
            free -= 1
            done += step >= n
    return done


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cap = [int(x) for x in data[2:2 + n]]
    rest = data[2 + n:]
    loads = [(int(rest[2 * j]), int(rest[2 * j + 1])) for j in range(m)]
    print(max_loads(n, cap, loads))


main()

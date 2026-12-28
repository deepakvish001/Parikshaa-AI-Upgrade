import sys
import heapq

import numpy as np


def plan_jobs(mins, needs, lines):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, lines = [int(x) for x in data[at:at + 3]]
        at += 3
        mins = data[at:at + n]
        at += n
        needs = data[at:at + 2 * m].reshape(m, 2)
        at += 2 * m
        first, finish, chain = plan_jobs(mins, needs, lines)
        if finish < 0:
            print("loop", len(first))
        else:
            print("plan", int(finish), int(chain))
        print(*[int(x) for x in first])


main()

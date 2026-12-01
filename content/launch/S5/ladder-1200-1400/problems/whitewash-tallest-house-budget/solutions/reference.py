import sys
from collections import deque


def longest_run(h, budget):
    # Two pointers: for each right end r, move the left end l up while the run l..r costs too much.
    # The cost is (tallest house in l..r) * (r - l + 1). dq holds indexes with falling heights, so the
    # tallest house of the current run is always h[dq[0]].
    dq = deque()
    best_len, best_start = 0, 0
    l = 0
    for r in range(len(h)):
        while dq and h[dq[-1]] <= h[r]:
            dq.pop()
        dq.append(r)
        while l <= r and h[dq[0]] * (r - l + 1) > budget:
            if dq[0] == l:
                dq.popleft()  # viz: drop
            l += 1  # viz: shrink
        if r - l + 1 > best_len:
            best_len, best_start = r - l + 1, l + 1  # viz: best
    return best_len, best_start


def main():
    data = sys.stdin.buffer.read().split()
    n, budget = int(data[0]), int(data[1])
    h = [int(v) for v in data[2:2 + n]]
    best_len, best_start = longest_run(h, budget)
    print(best_len, best_start)


main()

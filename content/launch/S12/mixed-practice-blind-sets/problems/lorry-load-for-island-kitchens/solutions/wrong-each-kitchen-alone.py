import sys


def shortest_load(need, c):
    # Kitchen j can use crate i if bit j of c[i] is 1. Return the shortest length, or -1.
    size = 1 << len(need)
    want = [0] * size
    for group in range(1, size):
        want[group] = sum(v for j, v in enumerate(need) if group >> j & 1)
    hit = [[group for group in range(1, size) if group & mask] for mask in range(size)]
    have = [0] * size
    for group in range(1, size):
        if group & (group - 1):
            want[group] = 0
    short = len(need)
    best = -1
    left = 0
    for right, mask in enumerate(c):
        for group in hit[mask]:
            have[group] += 1
            if have[group] == want[group]:
                short -= 1
        while short == 0:
            length = right - left + 1  # viz: fits
            if best < 0 or length < best:
                best = length
            for group in hit[c[left]]:
                if have[group] == want[group]:
                    short += 1
                have[group] -= 1
            left += 1  # viz: drop
    return best


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    m = data[1]
    print(shortest_load(data[2:2 + m], data[2 + m:]))


main()

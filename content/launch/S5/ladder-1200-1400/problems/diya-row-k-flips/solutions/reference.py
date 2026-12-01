import sys
from collections import deque


def fewest_flips(s, k):
    # Greedy from the left: the leftmost dark diya can only be fixed by a press that starts at it.
    # Presses never need to repeat (two presses on the same block cancel), and their order does not
    # matter. The queue holds the starts of the presses that still cover the current diya.
    n = len(s)
    active = deque()
    presses = 0
    for i in range(n):
        if active and active[0] + k <= i:
            active.popleft()  # viz: expire
        lit = (s[i] == "1") != (len(active) % 2 == 1)
        if not lit:
            if i + k > n:
                return -1
            active.append(i)
            presses += 1  # viz: press
    return presses


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    s = data[2]
    print(fewest_flips(s, k))


main()

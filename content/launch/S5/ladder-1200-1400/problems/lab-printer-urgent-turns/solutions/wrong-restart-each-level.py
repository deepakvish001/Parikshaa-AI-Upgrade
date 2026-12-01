import sys
from bisect import bisect_right


# Prints the jobs of each urgency from the start of the original line, not after the last printed job.
def print_turns(u):
    # Jobs of the highest urgency left are printed next, in circle order, starting just after the
    # last printed job. Lower jobs only rotate, so the circle order never changes.
    n = len(u)
    groups = {}
    for i in range(n):
        groups.setdefault(u[i], []).append(i)  # indices come in increasing order
    turn = [0] * n
    t = 0
    last = -1  # position of the last printed job; the queue front is just after it
    for level in sorted(groups, reverse=True):
        idx = groups[level]
        k = 0  # starts every urgency from the front of the original line
        for j in idx[k:] + idx[:k]:
            t += 1
            turn[j] = t
        last = idx[k - 1] if k > 0 else idx[-1]
    return turn


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    u = [int(x) for x in data[1:1 + n]]
    print(" ".join(map(str, print_turns(u))))


main()

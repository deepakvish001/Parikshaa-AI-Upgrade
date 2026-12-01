import sys
from collections import deque


def finish_times(p, s):
    # Round robin on a queue of (student, minutes left), with time jumps over rounds where nobody finishes.
    n = len(p)
    fin = [0] * n
    line = deque((i, p[i]) for i in range(n))
    t = 0
    while line:
        m = len(line)
        # Mistake: left // s instead of (left - 1) // s. A student whose minutes are an exact multiple of s
        # is jumped past their last turn, so they are recorded too late, after the whole jumped round.
        k = min(left // s for _, left in line)
        t += k * s * m
        for _ in range(m):
            i, left = line.popleft()
            left -= k * s
            use = min(s, left)
            t += use
            if left == use:
                fin[i] = t
            else:
                line.append((i, left - use))
    return fin


def main():
    data = sys.stdin.buffer.read().split()
    n, s = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:2 + n]]
    sys.stdout.write("\n".join(map(str, finish_times(p, s))) + "\n")


main()

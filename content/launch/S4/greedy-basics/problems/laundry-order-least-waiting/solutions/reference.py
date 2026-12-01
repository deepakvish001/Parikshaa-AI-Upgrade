import sys
from functools import cmp_to_key


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    t = [int(x) for x in data[1:1 + 2 * n:2]]
    w = [int(x) for x in data[2:2 + 2 * n:2]]

    def before(a, b):
        # a goes first when t[a] / w[a] < t[b] / w[b], compared without division:
        # t[a] * w[b] < t[b] * w[a]. Equal ratios keep the smaller bag number first.
        x, y = t[a] * w[b], t[b] * w[a]
        if x != y:
            return -1 if x < y else 1
        return a - b

    order = sorted(range(n), key=cmp_to_key(before))
    time = 0    # the minute the machine finishes the current bag
    total = 0   # student-minutes of waiting so far
    for k in range(n):
        j = order[k]
        time += t[j]
        total += w[j] * time   # viz: wash
    sys.stdout.write(str(total) + "\n" + " ".join(str(j + 1) for j in order) + "\n")


main()

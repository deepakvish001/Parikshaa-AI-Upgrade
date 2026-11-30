import sys
from functools import cmp_to_key

# Bug: the ratio is compared exactly, but for equal ratios the comparator goes straight to the
# name and skips the rule "more games first".
data = sys.stdin.buffer.read().split()
n = int(data[0])
teams = [(data[1 + 3 * i].decode(), int(data[2 + 3 * i]), int(data[3 + 3 * i])) for i in range(n)]


def before(a, b):
    left, right = a[1] * b[2], b[1] * a[2]
    if left != right:
        return -1 if left > right else 1
    return -1 if a[0] < b[0] else (1 if a[0] > b[0] else 0)


teams.sort(key=cmp_to_key(before))
sys.stdout.write("\n".join(t[0] for t in teams) + "\n")

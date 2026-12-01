import sys
from functools import cmp_to_key

out = []


def before(a, b):
    # a = (name, w, g). Higher w / g first, checked exactly: w_a * g_b against w_b * g_a.
    left, right = a[1] * b[2], b[1] * a[2]
    if left != right:
        return -1 if left > right else 1
    if a[2] != b[2]:
        return -1 if a[2] > b[2] else 1   # same ratio: more games first
    return -1 if a[0] < b[0] else (1 if a[0] > b[0] else 0)


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    teams = []
    for i in range(n):
        name = data[1 + 3 * i].decode()
        w = int(data[2 + 3 * i])
        g = int(data[3 + 3 * i])
        teams.append((name, w, g))   # viz: read
    teams.sort(key=cmp_to_key(before))   # viz: sort
    for name, w, g in teams:
        out.append(name)   # viz: emit
    sys.stdout.write("\n".join(out) + "\n")


main()

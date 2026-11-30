import sys
from functools import cmp_to_key

MOD = 10**9 + 7
out = []


def before(a, b):
    # Job a goes first when t_a / w_a < t_b / w_b, checked without division: t_a * w_b < t_b * w_a.
    left, right = a[0] * b[1], b[0] * a[1]
    return -1 if left < right else (1 if left > right else 0)


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    jobs = []
    clock = 0
    total = 0
    for i in range(n):
        t = int(data[1 + 2 * i])
        w = int(data[2 + 2 * i])
        jobs.append((t, w))   # viz: read
    jobs.sort(key=cmp_to_key(before))   # viz: sort
    for t, w in jobs:
        clock += t
        total += w * clock   # viz: run
    out.append(total % MOD)
    sys.stdout.write(f"{out[0]}\n")


main()

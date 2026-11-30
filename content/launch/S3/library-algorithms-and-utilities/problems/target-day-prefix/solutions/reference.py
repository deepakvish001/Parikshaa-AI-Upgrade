import sys
from bisect import bisect_left

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # pre[i] is the total of days 1..i+1, like C++ partial_sum (itertools.accumulate does the same).
    # Python integers never overflow, so 2 * 10^14 is no problem.
    pre = []
    run = 0
    for i in range(n):
        run += int(data[2 + i])
        pre.append(run)                                                        # viz: add
    for j in range(q):
        t = int(data[2 + n + j])
        # bisect_left is lower_bound: the first day whose total is >= t.
        i = bisect_left(pre, t)
        out.append(str(i + 1) if i < n else "NEVER")                           # viz: ask
    sys.stdout.write("\n".join(out) + "\n")


main()

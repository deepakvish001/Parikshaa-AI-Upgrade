import sys
from itertools import accumulate


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # One pass carries the largest weight seen so far to the right. Position j ends up with
    # min(largest of a[0..j], a[j + 1]), and the last position gets the largest of all.
    # accumulate and map do the whole pass in C, which is much faster than a Python loop.
    done = 0  # viz: start
    for p in range(1, k + 1):
        m = n - p  # after p - 1 passes the last p - 1 places are final, so stop at index m
        seg = a[:m + 1]
        run = list(accumulate(seg, max))
        new = list(map(min, run, seg[1:]))
        new.append(run[-1])
        if new == seg:  # no swap in this pass: the list is sorted, more passes change nothing
            break
        a[:m + 1] = new
        done = p  # viz: pass
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()

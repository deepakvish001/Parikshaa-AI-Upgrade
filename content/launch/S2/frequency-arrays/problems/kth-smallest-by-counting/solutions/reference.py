import sys


def kth_smallest_values(a, ks):
    # The count array needs one box per value from 0 to the largest value: top + 1 boxes.
    top = 0
    for x in a:
        if x > top:
            top = x
    cnt = [0] * (top + 1)
    for x in a:
        cnt[x] += 1
    # Empty boxes never change the running total, so list the full boxes once, in order.
    # (In Python a loop over all 10^6 boxes for each of 50 queries is slow; this skips the empty ones.)
    vals = [v for v in range(top + 1) if cnt[v] > 0]
    answers = []
    for k in ks:
        run = 0  # how many values are <= v so far; starts again at 0 for every query
        for v in vals:
            run += cnt[v]  # viz: add
            if run >= k:
                answers.append(v)  # viz: found
                break
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    ks = [int(x) for x in data[2 + n:2 + n + q]]
    answers = kth_smallest_values(a, ks)
    sys.stdout.write("\n".join(map(str, answers)) + "\n")


main()

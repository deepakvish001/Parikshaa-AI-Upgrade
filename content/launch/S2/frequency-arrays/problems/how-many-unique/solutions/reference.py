import sys


def unique_counts(a):
    # The count array needs one box per value from 0 to the largest value: top + 1 boxes.
    top = 0
    for x in a:
        if x > top:
            top = x
    cnt = [0] * (top + 1)
    for x in a:
        cnt[x] += 1
    # Walk every box from 0 to top, the last box too.
    distinct = 0
    once = 0
    for v in range(top + 1):
        if cnt[v] > 0:
            distinct += 1  # viz: seen
        if cnt[v] == 1:
            once += 1  # viz: once
    return distinct, once


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    distinct, once = unique_counts(a)
    sys.stdout.write(str(distinct) + " " + str(once) + "\n")


main()

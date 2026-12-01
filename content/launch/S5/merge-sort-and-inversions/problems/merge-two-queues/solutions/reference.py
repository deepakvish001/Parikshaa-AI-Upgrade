import sys


def merge_queues(a, b):
    n, m = len(a), len(b)
    i, j = 0, 0
    res = []
    # Both queues still have students: compare the two students at the front.
    while i < n and j < m:
        if a[i] <= b[j]:
            # <= sends queue A first on equal heights: this keeps the merge stable.
            res.append("A" + str(i + 1))  # viz: take-a
            i += 1
        else:
            res.append("B" + str(j + 1))  # viz: take-b
            j += 1
    # One queue is empty now. The rest of the other queue is already in order.
    while i < n:
        res.append("A" + str(i + 1))  # viz: rest
        i += 1
    while j < m:
        res.append("B" + str(j + 1))  # viz: rest
        j += 1
    return res


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + n + m]]
    sys.stdout.write(" ".join(merge_queues(a, b)) + "\n")


main()

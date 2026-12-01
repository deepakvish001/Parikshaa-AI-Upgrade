import sys


def merge_queues(a, b):
    n, m = len(a), len(b)
    i, j = 0, 0
    res = []
    while i < n and j < m:
        # Bug: strict < sends queue B first when the heights are equal.
        if a[i] < b[j]:
            res.append("A" + str(i + 1))
            i += 1
        else:
            res.append("B" + str(j + 1))
            j += 1
    while i < n:
        res.append("A" + str(i + 1))
        i += 1
    while j < m:
        res.append("B" + str(j + 1))
        j += 1
    return res


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + n + m]]
    sys.stdout.write(" ".join(merge_queues(a, b)) + "\n")


main()

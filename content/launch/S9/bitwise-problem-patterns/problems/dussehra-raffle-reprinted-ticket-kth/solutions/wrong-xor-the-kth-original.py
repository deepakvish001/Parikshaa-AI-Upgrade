import sys


def kth_tickets(queries):
    # each query is (low, high, c, k). Return one answer per query.
    answers = []
    for low, high, c, k in queries:
        blocks = []
        at = low
        while at <= high:
            size = at & -at if at else 1 << 60
            while at + size - 1 > high:
                size //= 2
            start = (at ^ c) & ~(size - 1)
            blocks.append((start, size))  # viz: block
            at += size
        answers.append((low + k - 1) ^ c)
        blocks = []
        for start, size in blocks:
            if k <= size:
                answers.append(start + k - 1)  # viz: found
                break
            k -= size  # viz: skip
    return answers


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    queries = [tuple(int(v) for v in data[1 + 4 * i:5 + 4 * i]) for i in range(q)]
    print(*kth_tickets(queries), sep="\n")


main()

import sys


def solve(fields, queries):
    # TODO: return 1 line for every query: a total area, or how many fields have area >= A.
    # bisect_left on a sorted list finds the first value >= A.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    fields = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    queries = []
    p = 2 + 2 * n
    for _ in range(q):
        if data[p] == b"1":
            queries.append((1, int(data[p + 1]), int(data[p + 2])))
            p += 3
        else:
            queries.append((2, int(data[p + 1])))
            p += 2
    sys.stdout.write("\n".join(solve(fields, queries)) + "\n")


main()

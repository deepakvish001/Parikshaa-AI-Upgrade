import sys


def knock_on(n, buffer, queries):
    # buffer[j] is the spare time after flight j+1 (0-indexed list). queries is a list of (i, d), i from 1.
    before = [0] * n
    for j in range(1, n):
        before[j] = before[j - 1] + buffer[j - 1]
    running = [0] * (n + 1)
    for j in range(n):
        running[j + 1] = running[j] + before[j]
    answers = []
    for i, d in queries:
        first = i - 1
        stop = bisect.bisect_left(before, before[first] + d, first)
        late = stop - first
        total = late * (d + before[first]) - (running[stop] - running[first])  # viz: ask
        answers.append((late, total))
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    buffer = [int(x) for x in data[2:n + 1]]
    rest = data[n + 1:]
    queries = [(int(rest[2 * k]), int(rest[2 * k + 1])) for k in range(q)]
    for late, total in knock_on(n, buffer, queries):
        print(late, total)


import bisect

main()

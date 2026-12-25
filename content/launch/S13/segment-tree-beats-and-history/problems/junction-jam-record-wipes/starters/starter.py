import sys


def jam_records(n, score, events):
    # events: tuples (1, l, r, v), (2, l, r) or (3, l, r). Return the list of answers.
    # TODO: your code here
    return []


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k, q = data[:3]
    score = [data[3 + i % k] for i in range(n)]
    at = 3 + k
    events = []
    for _ in range(q):
        size = 4 if data[at] == 1 else 3
        events.append(tuple(data[at:at + size]))
        at += size
    print("\n".join(map(str, jam_records(n, score, events))))


main()

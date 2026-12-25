import sys


def speed_boards(n, limit, steps):
    # steps: tuples (1, l, r, x), (2, l, r, v) or (3, l, r). Return the list of answers.
    # TODO: your code here
    return []


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    k, g, q = data[:3]
    n = k * g
    limit = [data[3 + i // g] for i in range(n)]
    at = 3 + k
    steps = []
    for _ in range(q):
        size = 3 if data[at] == 3 else 4
        steps.append(tuple(data[at:at + size]))
        at += size
    print("\n".join(map(str, speed_boards(n, limit, steps))))


main()

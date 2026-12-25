import sys


def car_totals(n, flow, events):
    # events: tuples (1, t, l, r, x), (2, t, l, r, v) or (3, t, l, r). Return the answers.
    # TODO: your code here
    return []


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    k, g, q = data[:3]
    n = k * g
    flow = [data[3 + i // g] for i in range(n)]
    at = 3 + k
    events = []
    for _ in range(q):
        size = 4 if data[at] == 3 else 5
        events.append(tuple(data[at:at + size]))
        at += size
    print("\n".join(map(str, car_totals(n, flow, events))))


main()

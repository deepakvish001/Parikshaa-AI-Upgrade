import sys


def last_arrival(n, a, b):
    order = sorted(range(n), key=lambda i: -b[i])
    reach = []
    clock = 0
    for i in order:
        clock += a[i]
        reach.append(clock + b[i])
    after = [0] * (n + 1)
    for j in range(n - 1, -1, -1):
        after[j] = max(after[j + 1], reach[j])
    best = None
    before = 0
    for j in [reach.index(max(reach))]:
        i = order[j]
        before = max(reach[:j], default=0)
        last = max(clock, before, after[j + 1] - a[i])
        if best is None or last < best:
            best = last  # viz: try
        before = max(before, reach[j])  # viz: keep
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1::2]]
    b = [int(x) for x in data[2::2]]
    print(last_arrival(n, a, b))


main()

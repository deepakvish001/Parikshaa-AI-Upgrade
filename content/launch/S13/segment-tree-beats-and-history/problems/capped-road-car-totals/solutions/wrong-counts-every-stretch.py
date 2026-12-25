import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    flow = [int(x) for x in data[2:2 + n]]
    passed = [0] * n
    clock = 0
    at = 2 + n
    for _ in range(q):
        kind, t, l, r = int(data[at]), int(data[at + 1]), int(data[at + 2]) - 1, int(data[at + 3])
        at += 4
        for i in range(n):
            passed[i] += flow[i] * (t - clock)
        clock = t
        if kind == 3:
            print(sum(passed[l:r]))
            continue
        value = int(data[at])
        at += 1
        for i in range(l, r):
            if kind == 2:
                flow[i] += value
            elif flow[i] > value:
                flow[i] = value


main()

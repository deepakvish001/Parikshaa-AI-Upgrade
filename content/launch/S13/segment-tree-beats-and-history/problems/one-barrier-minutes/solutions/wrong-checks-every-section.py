import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    barriers = [0] * n
    slow = [0] * n
    spans = [None]
    clock = 0
    at = 2
    for _ in range(q):
        kind, t = int(data[at]), int(data[at + 1])
        for i in range(n):
            if barriers[i] == 1:
                slow[i] += t - clock
        clock = t
        if kind == 2:
            l, r = spans[int(data[at + 2])]
            at += 3
        else:
            l, r = int(data[at + 2]) - 1, int(data[at + 3])
            at += 4
        spans.append((l, r))
        if kind == 3:
            print(sum(slow[l:r]))
        for i in range(l, r):
            if kind == 1:
                barriers[i] += 1
            elif kind == 2:
                barriers[i] -= 1


main()

import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    t = [0] + [int(x) for x in data[1:]] + [0]
    best = -1
    stack = [(0, 0, 0)]
    while stack:
        p, last, cost = stack.pop()
        if p == n + 1:
            if best < 0 or cost < best:
                best = cost
            continue
        for j in (1, 2, 3):
            q = p + j
            if j != last and q <= n + 1 and t[q] >= 0:
                stack.append((q, j, cost + t[q]))
    print(best)


main()

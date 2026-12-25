import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    up = [0, 0] + [int(x) for x in data[1:n]]
    kind = data[n]
    cost = [None] * (n + 1)
    for v in range(n, 0, -1):
        c = kind[v - 1]
        if c in "01":
            cost[v] = (0, 1) if c == "0" else (1, 0)
            continue
        inputs = [cost[i] for i in range(2, n + 1) if up[i] == v]
        if c == "A":
            cost[v] = (min(a for a, b in inputs), sum(b for a, b in inputs))
        else:
            cost[v] = (sum(a for a, b in inputs), min(b for a, b in inputs))
    zero, one = cost[1]
    print(0 if zero == 0 else 1, one if zero == 0 else zero)


main()

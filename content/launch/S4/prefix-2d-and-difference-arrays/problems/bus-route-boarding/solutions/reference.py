import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    # d has n + 2 boxes: stops 1..n, plus d[n + 1] for a group that rides to the last stop.
    d = [0] * (n + 2)
    load = [0] * (n + 1)
    pos = 2
    for _ in range(m):
        l, r, x = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        d[l] += x  # x people get on at stop l
        d[r + 1] -= x  # viz: add
    # The load at stop i is d[1] + d[2] + ... + d[i]: a running total, one pass.
    run = 0
    for i in range(1, n + 1):
        run += d[i]
        load[i] = run  # viz: stop
    sys.stdout.write(" ".join(map(str, load[1:])) + "\n")


main()

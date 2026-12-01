import sys


def plan_days(n, k, allowed, adj):
    # allowed[v]: bitmask of the free days of paper v (bit d - 1 for day d); adj[v]: papers that clash with v.
    # Return the list of days, one per paper (days count from 1).
    # TODO: your code here
    return [0] * n


def main():
    data = sys.stdin.buffer.read().split()
    # read the input, solve, print
    n, k, m = int(data[0]), int(data[1]), int(data[2])
    pos = 3
    allowed = []
    for _ in range(n):
        c = int(data[pos])
        mask = 0
        for d in data[pos + 1:pos + 1 + c]:
            mask |= 1 << (int(d) - 1)
        allowed.append(mask)
        pos += 1 + c
    adj = [[] for _ in range(n)]
    for _ in range(m):
        u, v = int(data[pos]) - 1, int(data[pos + 1]) - 1
        pos += 2
        adj[u].append(v)
        adj[v].append(u)
    print(" ".join(map(str, plan_days(n, k, allowed, adj))))


main()

import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[:2]
    depth = data[2:n + 2]
    foe = set()
    for j in range(q):
        x, y = data[n + 2 + 2 * j] - 1, data[n + 3 + 2 * j] - 1
        foe ^= {(x, y), (y, x)}
        cost = [-1] * (1 << n)
        cost[0] = 0
        for done in range((1 << n) - 1):
            if cost[done] < 0:
                continue
            a = 0
            while done >> a & 1:
                a += 1
            for b in range(a + 1, n):
                if not done >> b & 1 and (a, b) not in foe:
                    now = cost[done] + max(depth[a], depth[b])
                    both = done | 1 << a | 1 << b
                    if cost[both] < 0 or now < cost[both]:
                        cost[both] = now
        print(cost[-1])


main()

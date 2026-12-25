import sys


def main():
    data = sys.stdin.read().split()
    n, m, s, t = (int(x) for x in data[:4])
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b = int(data[4 + 2 * i]), int(data[5 + 2 * i])
        near[a].append(b)
        near[b].append(a)
    limit = 2 * n + 2
    if t > limit:
        t = limit + (t - limit) % 2
    now = {s}
    for _ in range(t):
        now = {u for v in now for u in near[v]}
    print(len(now))
    if now:
        print(*sorted(now))


main()

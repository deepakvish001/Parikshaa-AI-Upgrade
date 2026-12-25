import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    want = [0] + data[1:n + 1]
    fine = [0] + data[n + 1:2 * n + 1]
    rest = data[2 * n + 1:]
    edges = sorted((rest[i + 2], rest[i], rest[i + 1]) for i in range(0, len(rest), 3))
    have = [0] * (n + 1)
    money = sum(f * x for f, x in zip(fine, want))
    for w, u, v in edges:
        change = w
        for room in (u, v):
            change += fine[room] if have[room] >= want[room] else -fine[room]
        if change < 0:
            money += change
            have[u] += 1
            have[v] += 1
    print(money)


main()

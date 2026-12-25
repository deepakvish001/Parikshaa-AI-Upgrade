import sys


def main():
    n, a, b, lo, hi = map(int, sys.stdin.read().split())
    days = [{a}]
    for _ in range(n - 1):
        days.append({w + d for w in days[-1] for d in (-1, 1) if lo <= w + d <= hi})
    if b not in days[-1]:
        print(-1)
        return
    path = [b]
    for seen in reversed(days[:-1]):
        at = path[-1]
        path.append(at - 1 if at - 1 in seen else at + 1)
    print(*reversed(path))


main()

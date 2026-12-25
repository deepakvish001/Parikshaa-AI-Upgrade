import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[0], data[1], data[2]
    a = data[3:]
    moves = []
    for length in (k, m):
        for start in range(n - length + 1):
            moves.append(((1 << length) - 1) << start)
    seen = {0}
    stack = [0]
    while stack:
        mask = stack.pop()
        for move in moves:
            if mask ^ move not in seen:
                seen.add(mask ^ move)
                stack.append(mask ^ move)
    best = None
    for mask in seen:
        total = 0
        for i in range(n):
            total += -a[i] if mask >> i & 1 else a[i]
        if best is None or total > best:
            best = total
    print(best)


main()

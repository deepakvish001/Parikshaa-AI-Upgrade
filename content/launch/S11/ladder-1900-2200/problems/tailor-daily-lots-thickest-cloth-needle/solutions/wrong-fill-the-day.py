import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L, R = data[:3]
    a = data[3:]
    can = [True] + [False] * n
    for left in range(1, n + 1):
        can[left] = any(can[left - s] for s in range(L, min(R, left) + 1))
    if not can[n]:
        print(-1)
        return
    i = total = 0
    while i < n:
        for s in range(min(R, n - i), L - 1, -1):
            if can[n - i - s]:
                break
        total += max(a[i:i + s])
        i += s
    print(total)


main()

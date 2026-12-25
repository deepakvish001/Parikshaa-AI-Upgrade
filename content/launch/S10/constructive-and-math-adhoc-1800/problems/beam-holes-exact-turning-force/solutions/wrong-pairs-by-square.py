import sys


def main():
    n, t = map(int, sys.stdin.read().split())
    need = n * (n + 1) * (2 * n + 1) // 6 - t
    if need < 0:
        print(-1)
        return
    res = list(range(1, n + 1))
    used = [False] * n
    steps = 0
    for d in range(n - 1, 0, -1):
        if d * d > need:
            continue
        for i in range(n - d):
            steps += 1
            if not used[i] and not used[i + d]:
                used[i] = used[i + d] = True
                res[i], res[i + d] = res[i + d], res[i]
                need -= d * d
                break
        if steps > 3000000:
            break
    if need:
        print(-1)
    else:
        print(*res)


main()

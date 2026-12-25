import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    m, n, q = next(data), next(data), next(data)
    have = [0] * (m + 1)
    for _ in range(n):
        have[next(data)] += 1
    for _ in range(q):
        t = next(data)
        if t == 1:
            have[next(data)] += 1
        elif t == 2:
            have[next(data)] -= 1
        else:
            x, k = next(data), next(data)
            answer = -1
            for d in range(m):
                for y in ([x] if d == 0 else [x - d, x + d]):
                    if 1 <= y <= m and have[y] == 0:
                        k -= 1
                        if k == 0:
                            answer = y
                            break
                if answer != -1:
                    break
            print(answer)


main()

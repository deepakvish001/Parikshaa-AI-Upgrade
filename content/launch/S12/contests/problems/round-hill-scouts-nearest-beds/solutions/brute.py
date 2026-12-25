import sys


def flow(n, scouts, beds, d):
    send = [[0] * n for _ in range(n)]
    free = beds[:]
    near = [[j for j in range(n) if min((i - j) % n, (j - i) % n) <= d] for i in range(n)]

    def push(i, seen):
        for j in near[i]:
            if j in seen:
                continue
            seen.add(j)
            if free[j]:
                free[j] -= 1
                send[i][j] += 1
                return True
            for other in range(n):
                if send[other][j] and push(other, seen):
                    send[other][j] -= 1
                    send[i][j] += 1
                    return True
        return False

    for i in range(n):
        for _ in range(scouts[i]):
            if not push(i, set()):
                return False
    return True


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    scouts, beds = data[1:n + 1], data[n + 1:]
    for d in range(n // 2 + 1):
        if flow(n, scouts, beds, d):
            print(d)
            return
    print(-1)


main()

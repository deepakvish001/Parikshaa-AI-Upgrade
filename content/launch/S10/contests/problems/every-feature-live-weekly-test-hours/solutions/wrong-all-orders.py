import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    cap = data[2:9]
    hours = data[9:9 + n]
    pairs = data[9 + n:]
    need = [[] for _ in range(n)]
    for j in range(m):
        need[pairs[2 * j + 1] - 1].append(pairs[2 * j] - 1)
    best = [10**9]
    done = [False] * n

    def walk(count, day, used):
        if day >= best[0]:
            return
        if count == n:
            best[0] = day
            return
        for i in range(n):
            if done[i] or not all(done[a] for a in need[i]):
                continue
            d, u = day, used
            while u + hours[i] > cap[d % 7]:
                d += 1
                u = 0
            done[i] = True
            walk(count + 1, d, u + hours[i])
            done[i] = False

    walk(0, 0, 0)
    print(best[0] + 1)


main()

import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    links = [(int(data[2 + 3 * i]), int(data[3 + 3 * i]), int(data[4 + 3 * i])) for i in range(m)]
    far = 10 ** 9
    best = [[far, far] for _ in range(n + 1)]
    best[1][0] = 0
    changed = True
    while changed:
        changed = False
        for u, v, t in links:
            for a, b in ((u, v), (v, u)):
                for last in (0, 1):
                    if last == 1 and t == 1:
                        continue
                    if best[a][last] + 1 < best[b][t]:
                        best[b][t] = best[a][last] + 1
                        changed = True
    answer = min(best[n])
    print(answer if answer < far else -1)


main()

import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    owner = [{} for _ in range(n + 1)]
    for i in range(m):
        a, b, c = data[3 + 3 * i:6 + 3 * i]
        owner[a][b] = owner[b][a] = c
    walks = 0
    for a in range(1, n + 1):
        for b, first in owner[a].items():
            for c, second in owner[b].items():
                if c == a or second == first:
                    continue
                for d, third in owner[c].items():
                    if d == b or third == second or a not in owner[d]:
                        continue
                    last = owner[d][a]
                    if last != third and last != first:
                        walks += 1
    print(walks // 8)


main()

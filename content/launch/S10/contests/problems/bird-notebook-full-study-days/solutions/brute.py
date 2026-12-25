import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, m, L, C = data[:4]
    need = [0] + data[4:4 + m]
    worth = [0] + data[4 + m:4 + 2 * m]
    seen = data[4 + 2 * m:]
    best = [(0, 0)]
    for i in range(1, n + 1):
        count = {}
        points = 0
        options = []
        for j in range(i - 1, max(-1, i - L - 1), -1):
            s = seen[j]
            count[s] = count.get(s, 0) + 1
            if count[s] == need[s]:
                points += worth[s]
            elif count[s] == need[s] + 1:
                points -= worth[s]
            score, days = best[j]
            options.append((score + points - C, -(days + 1)))
        score, days = max(options)
        best.append((score, -days))
    print(best[n][0], best[n][1])


main()

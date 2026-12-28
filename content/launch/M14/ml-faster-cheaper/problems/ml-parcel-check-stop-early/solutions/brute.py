import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m, k, start = data[at:at + 4]
        at += 4
        points = []
        for _ in range(m):
            points.append(data[at:at + k])
            at += k
        line_up = sorted(range(m), key=lambda j: (min(points[j]) - max(points[j]), j))
        decisions, used = [], []
        for _ in range(n):
            row = data[at:at + m]
            at += m
            score, asked = start, 0
            while True:
                rest = line_up[asked:]
                if score + sum(min(points[j]) for j in rest) >= 0:
                    decisions.append(1)
                    break
                if score + sum(max(points[j]) for j in rest) < 0:
                    decisions.append(0)
                    break
                j = line_up[asked]
                score += points[j][row[j]]
                asked += 1
            used.append(asked)
        print(*decisions)
        print(*used)


main()

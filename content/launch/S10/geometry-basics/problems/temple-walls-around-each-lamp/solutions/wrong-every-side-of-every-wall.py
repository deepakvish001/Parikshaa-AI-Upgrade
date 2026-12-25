import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    walls = []
    for _ in range(next(d)):
        walls.append([(next(d), next(d)) for _ in range(next(d))])
    answers = []
    for _ in range(next(d)):
        px, py = next(d), next(d)
        inside = 0
        on = False
        for w in walls:
            left = right = False
            for i in range(len(w)):
                (ax, ay), (bx, by) = w[i - 1], w[i]
                v = (bx - ax) * (py - ay) - (by - ay) * (px - ax)
                if v > 0:
                    left = True
                elif v < 0:
                    right = True
                elif min(ax, bx) <= px <= max(ax, bx) and min(ay, by) <= py <= max(ay, by):
                    on = True
            if not (left and right):
                flat = [1 for i in range(len(w)) if (w[i][0] - w[i - 1][0]) * (py - w[i - 1][1]) == (w[i][1] - w[i - 1][1]) * (px - w[i - 1][0])]
                if not flat:
                    inside += 1
        answers.append(-1 if on else inside)
    print(*answers)


main()

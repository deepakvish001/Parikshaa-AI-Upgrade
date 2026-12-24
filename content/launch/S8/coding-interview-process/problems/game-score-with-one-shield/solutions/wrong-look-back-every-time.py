import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, fee = data[0], data[1]
    points = data[2:]
    answer = []
    for end in range(n):
        total, worst, best = 0, None, None
        for start in range(end, -1, -1):
            total += points[start]
            worst = points[start] if worst is None else min(worst, points[start])
            value = max(total, total - worst - fee)
            best = value if best is None else max(best, value)
        answer.append(best)
    print(*answer)


main()

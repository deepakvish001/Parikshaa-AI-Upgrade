import sys


def biggest_drop(n, score):
    drops = 0
    best = 0
    for i in range(1, n):
        fall = score[i - 1] - score[i]  # viz: look
        if fall > 0:
            drops += 1
            best = max(best, fall)
    return drops, max(score) - min(score)


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n = data[0]
    print(*biggest_drop(n, data[1:1 + n]))


main()

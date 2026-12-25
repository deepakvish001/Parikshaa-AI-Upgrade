import sys


def runner_up(n, score):
    top = -1
    second = -1
    count = 0
    top_count = 0
    for i in range(n):
        x = score[i]  # viz: look
        if x > top:
            second, count = top, top_count
            top, top_count = x, 1
        elif x == top:
            top_count += 1
        elif x > second:
            second, count = x, 1
        elif x == second:
            count += 1
    return second, count


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n = data[0]
    print(*runner_up(n, data[1:1 + n]))


main()

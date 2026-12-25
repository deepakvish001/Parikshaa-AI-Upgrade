import sys


def compare_windows(colours, checks):
    # checks holds (i, j, size), 1-based starts. Return a list of pairs (x, y).
    pick = random.Random()
    weight = [pick.getrandbits(64) for _ in range(100001)]
    ones = [0]
    squares = [0]
    mark = [0]
    for v in colours:
        ones.append(ones[-1] + v)
        squares.append(squares[-1] + v * v)
        mark.append(mark[-1] + weight[v])
    answers = []
    for i, j, size in checks:
        a, b = i - 1, j - 1
        d1 = ones[a + size] - ones[a] - ones[b + size] + ones[b]
        d2 = squares[a + size] - squares[a] - squares[b + size] + squares[b]
        h = mark[a + size] - mark[a] - mark[b + size] + mark[b]
        answer = (-1, -1)
        if d1 == 0:
            if d2 == 0 and h == 0:
                answer = (0, 0)
        elif d2 % d1 == 0:
            total = d2 // d1
            x = (total + d1) // 2
            y = total - x
            if (total + d1) % 2 == 0 and 1 <= x <= 100000 and 1 <= y <= 100000 and h == weight[x] - weight[y]:
                answer = (x, y)
        answers.append(answer)  # viz: check
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rest = iter(data[2 + n:])
    for x, y in compare_windows(data[2:2 + n], zip(rest, rest, rest)):
        print(x, y)


import random

main()

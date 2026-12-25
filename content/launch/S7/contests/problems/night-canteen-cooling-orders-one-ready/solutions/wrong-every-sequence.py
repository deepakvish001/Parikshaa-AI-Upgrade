import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, T = data[0], data[1]
    dishes = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(n)]
    used = [False] * n
    answer = 0

    def go(minute, money, box):
        nonlocal answer
        if money > answer:
            answer = money
        for i in range(n):
            if used[i]:
                continue
            v, d, t = dishes[i]
            used[i] = True
            if not box:
                go(minute, money + v, True)
            if minute + t <= T:
                go(minute + t, money + v - d * (minute + t), box)
            used[i] = False

    go(0, 0, False)
    print(answer)


sys.setrecursionlimit(10000)
main()

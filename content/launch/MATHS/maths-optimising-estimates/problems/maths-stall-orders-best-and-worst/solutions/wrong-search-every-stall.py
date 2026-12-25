import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    a = data[2:2 + n]
    b = data[2 + n:2 + n + m]
    answers = []
    for sign in (1, -1):
        orders = sorted((sign * y for y in b), key=abs, reverse=True)
        free = a[:]
        total = 0
        for y in orders:
            pick = 0
            for i in range(len(free)):
                if (free[i] < free[pick]) if y < 0 else (free[i] > free[pick]):
                    pick = i
            total += free[pick] * y
            free[pick] = free[-1]
            free.pop()
        answers.append(sign * total)
    print(answers[0], answers[1])


main()

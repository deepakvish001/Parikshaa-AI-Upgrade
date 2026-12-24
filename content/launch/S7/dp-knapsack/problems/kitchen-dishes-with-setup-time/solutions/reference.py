import sys


def best_earning(n, M, setup, cook, pay):
    best = [0] * (M + 1)
    for i in range(n):
        s, t, p = setup[i], cook[i], pay[i]
        using = [-1] * (M + 1)
        for time in range(t, M + 1):
            top = using[time - t]
            if time >= s + t and best[time - s - t] > top:
                top = best[time - s - t]
            if top >= 0:
                using[time] = top + p
        best = [a if a > b else b for a, b in zip(best, using)]  # viz: dish
    return best[M]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_earning(data[0], data[1], data[2::3], data[3::3], data[4::3]))


main()

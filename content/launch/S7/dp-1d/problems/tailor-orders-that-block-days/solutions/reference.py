import sys


def best_pay(need, pay):
    n = len(need)
    best = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        best[i] = best[i + 1]
        if i + need[i] <= n:
            best[i] = max(best[i], pay[i] + best[i + need[i]])  # viz: day
    return best[0]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    need = [int(x) for x in data[1:n + 1]]
    pay = [int(x) for x in data[n + 1:]]
    print(best_pay(need, pay))


main()

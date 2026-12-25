import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    a, b, m, k = data[:4]
    games = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(m)]
    sys.setrecursionlimit(20000)
    day = [0] * m

    def place(i, days, busy, held):
        if i == m:
            return True
        x, y = games[i]
        for d in range(1, days + 1):
            if held[d] < k and ("N", x, d) not in busy and ("W", y, d) not in busy:
                busy.add(("N", x, d))
                busy.add(("W", y, d))
                held[d] += 1
                day[i] = d
                if place(i + 1, days, busy, held):
                    return True
                busy.discard(("N", x, d))
                busy.discard(("W", y, d))
                held[d] -= 1
        return False

    days = 1
    while not place(0, days, set(), [0] * (days + 1)):
        days += 1
    print(days)
    print(*day)


main()

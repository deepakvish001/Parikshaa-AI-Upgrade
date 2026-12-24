import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    need = [int(x) for x in data[1:n + 1]]
    pay = [int(x) for x in data[n + 1:]]

    def go(day):
        if day >= n:
            return 0
        best = go(day + 1)
        if day + need[day] <= n:
            best = max(best, pay[day] + go(day + need[day]))
        return best

    print(go(0))


main()

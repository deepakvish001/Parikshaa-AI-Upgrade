import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    answer = []
    for broken in range(1, n + 1):
        power = [True]
        for i in range(1, n + 1):
            lit = i != broken and any(power[data[2 * i - 1]:data[2 * i] + 1])
            power.append(lit)
        answer.append(power.count(False) - 1)
    print(*answer)


main()

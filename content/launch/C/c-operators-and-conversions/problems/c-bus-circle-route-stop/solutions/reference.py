import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, q = data[0], data[1]
    now = 0
    for s in data[2:2 + q]:
        rounds = abs(s) // k
        if s < 0:
            rounds = -rounds
        left = s - rounds * k
        now = (now + s) % k
        print(rounds, left, now)


main()

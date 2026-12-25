import sys


def min_steps(n, now, want):
    balance = 0
    steps = 0
    for i in range(n):
        have = (now[i] == "G") ^ (i & 1)
        need = (want[i] == "G") ^ (i & 1)
        balance += have - need
        steps += abs(balance)  # viz: seat
    return steps if balance == 0 else -1


def main():
    data = sys.stdin.read().split()
    print(min_steps(int(data[0]), data[1], data[2]))


main()

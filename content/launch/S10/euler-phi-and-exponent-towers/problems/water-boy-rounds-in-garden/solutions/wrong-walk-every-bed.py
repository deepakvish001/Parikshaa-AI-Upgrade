import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        m = int(data[1 + 2 * i])
        a = int(data[2 + 2 * i])
        rounds = 0
        for start in range(m):
            x = start * a % m
            steps = 0
            while x > start and steps < m:
                x = x * a % m
                steps += 1
            if x == start:
                rounds += 1
        print(rounds)


main()

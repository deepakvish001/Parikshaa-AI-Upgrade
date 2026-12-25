import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        m = int(data[1 + 2 * i])
        a = int(data[2 + 2 * i])
        seen = [0] * m
        rounds = 0
        for start in range(m):
            x = start
            while seen[x] == 0:
                seen[x] = start + 1
                x = x * a % m
            if seen[x] == start + 1:
                rounds += 1
        print(rounds)


main()

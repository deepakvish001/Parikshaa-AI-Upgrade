import sys


def main():
    data = sys.stdin.read().split()
    for t in range(int(data[0])):
        low, high = int(data[1 + 2 * t]), int(data[2 + 2 * t])
        total = 0
        for n in range(low, high + 1):
            changes = 0
            for k in range(1, n + 1, 2):
                if n % k == 0:
                    changes += 1
            total += changes % 2
        print(total)


main()

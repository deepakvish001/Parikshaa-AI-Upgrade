import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    paid = 0
    for t in data[2:]:
        streak = 0
        for _ in range(int(t)):
            if streak == k:
                streak = 0
            else:
                streak += 1
                paid += 1
    print(paid)


main()

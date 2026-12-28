import sys


def mean_squared_error(guess, truth):
    total = 0.0
    for g, y in zip(guess, truth):
        total += (g - y) * (g - y)
    return total / len(guess)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        guess = [float(x) for x in data[at:at + n]]
        at += n
        truth = [float(x) for x in data[at:at + n]]
        at += n
        print("%.6f" % mean_squared_error(guess, truth))


main()

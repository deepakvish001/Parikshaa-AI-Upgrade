import sys


def fewest_steps(n):
    steps = 0
    while n > 1:
        if n % 2 == 0:
            n //= 2
        elif n == 3 or n % 4 == 1:
            n -= 1
        else:
            n += 1
        steps += 1  # viz: press
    return steps


def main():
    data = sys.stdin.read().split()
    print(*[fewest_steps(int(word)) for word in data[1:]])


main()

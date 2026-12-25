import sys


def card_order(k, a, b):
    # Return the line as a list.
    total = 1 << k
    rule = total + 1
    while True:
        x, steps = 1, 0
        old = []
        while x not in old:
            old.append(x)
            x = x * 2 if x * 2 < total else x * 2 ^ rule
            steps += 1
        if x == 1 and steps == total - 1:
            break
        rule += 2
    line = [a]
    x = a ^ b
    for _ in range(total - 1):
        x = x * 2 if x * 2 < total else x * 2 ^ rule
        line.append(x ^ a)  # viz: card
    return line


def main():
    k, a, b = map(int, sys.stdin.read().split())
    print(*card_order(k, a, b))


main()

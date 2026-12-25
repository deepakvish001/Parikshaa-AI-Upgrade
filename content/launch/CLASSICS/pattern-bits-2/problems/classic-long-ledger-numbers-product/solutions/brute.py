import sys


def main():
    a, b = sys.stdin.read().split()
    total = [0] * (len(a) + len(b))
    for i, x in enumerate(reversed(a)):
        for j, y in enumerate(reversed(b)):
            total[i + j] += (ord(x) - 48) * (ord(y) - 48)
    carry = 0
    for i in range(len(total)):
        carry, total[i] = divmod(total[i] + carry, 10)
    while len(total) > 1 and total[-1] == 0:
        total.pop()
    print("".join(map(str, reversed(total))))


main()

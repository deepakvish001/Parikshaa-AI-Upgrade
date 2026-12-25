import sys


def min_retunes(c):
    # c[i] is the channel of tower i + 1; the last tower is next to the first. Return the number.
    n = len(c)
    if n > 1:
        return sum(1 for i in range(n) if c[i] == c[i - 1])
    start = -1
    for i in range(n):
        if c[i] != c[i - 1]:
            start = i
            break
    if start < 0:
        return 0 if n == 1 else (n + 1) // 2
    total = 0
    length = 0
    for k in range(n):
        i = (start + k) % n
        length += 1
        if c[(i + 1) % n] != c[i]:  # viz: look
            total += length // 2
            length = 0
    return total


def main():
    data = sys.stdin.read().split()
    c = [int(x) for x in data[1:]]
    print(min_retunes(c))


main()

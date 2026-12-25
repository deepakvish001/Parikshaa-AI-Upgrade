import sys


def count_nights(n, uses):
    used = 0
    blocks = 0
    odd = 0
    for i in range(n):
        if uses[i]:  # viz: door
            used += 1
            if not uses[i - 1]:
                blocks += 1
        if (uses[i] + uses[i - 1]) % 2:
            odd += 1
    if blocks > 1 or odd > 2:
        return 0
    if odd == 2:
        return 2
    if used == 0 or used == n:
        return n
    return used + 1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    uses = [int(x) for x in data[1:]]
    print(count_nights(n, uses))


main()

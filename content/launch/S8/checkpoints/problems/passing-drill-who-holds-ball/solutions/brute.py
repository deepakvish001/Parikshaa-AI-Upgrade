import sys


def main():
    data = sys.stdin.read().split()
    n, s, k = int(data[0]), int(data[1]), int(data[2])
    jump = [0] + [int(x) for x in data[3:]]
    held = {s}
    at = s
    for _ in range(min(k, n)):
        at = jump[at]
        held.add(at)
    holder = s
    left = k
    while left:
        if left % 2 == 1:
            holder = jump[holder]
        jump = [jump[x] for x in jump]
        left //= 2
    print(holder, len(held))


main()

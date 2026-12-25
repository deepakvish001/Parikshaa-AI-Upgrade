import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    wrong = [int(a != b) for a, b in zip(data[1], data[2])]
    total = 0
    for left in range(n):
        x = y = 0
        for right in range(left, n):
            z = wrong[right]
            if x:
                y ^= 1
                z ^= 1
            x, y = y, z
            if not x and not y:
                total += 1
    print(total)


main()

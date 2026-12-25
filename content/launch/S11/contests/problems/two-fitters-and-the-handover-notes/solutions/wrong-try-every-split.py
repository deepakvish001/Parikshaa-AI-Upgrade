import sys


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), int(data[1])
    best = 10 ** 9
    for mask in range(1 << n):
        total = [0, 0]
        for i in range(n):
            who = mask >> i & 1
            total[who] += int(data[2 + 2 * i + who])
            if i and who != mask >> (i - 1) & 1:
                total[who] += s
        best = min(best, max(total))
    print(best)


main()

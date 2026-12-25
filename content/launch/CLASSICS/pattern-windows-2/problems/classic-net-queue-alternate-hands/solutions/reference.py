import sys


def min_swaps(line):
    # line is a string of '0' and '1'. Return the smallest cost.
    n = len(line)
    wrong = 0
    best = n
    for i in range(2 * n):
        if line[i % n] != "01"[i % 2]:  # viz: enter
            wrong += 1
        if i >= n and line[i - n] != "01"[(i - n) % 2]:
            wrong -= 1
        if i >= n - 1:
            best = min(best, wrong, n - wrong)
    return best


def main():
    line = sys.stdin.read().split()[0]
    print(min_swaps(line))


main()

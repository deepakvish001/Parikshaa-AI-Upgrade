import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                     # viz: read
    total = 0
    for i in range(1, n + 1):            # fix 1: marks 1 to n, all n of them
        total = total + int(data[i])     # viz: add
    average = total / n                  # viz: average
    print(f"{average:.2f}")              # viz: show


main()

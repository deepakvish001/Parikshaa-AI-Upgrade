import sys
import itertools


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    marks = data[1] if n > 1 else ""
    for p in itertools.permutations(range(1, n + 1)):
        if all((p[i] < p[i + 1]) == (marks[i] == "R") for i in range(n - 1)):
            print(*p)
            return


main()

import itertools
import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, r = data[0], data[2]
    choices = [data[3 + 2 * i:5 + 2 * i] for i in range(n)]
    clashes = [data[3 + 2 * n + 2 * i:5 + 2 * n + 2 * i] for i in range(r)]
    for picked in itertools.product(*choices):
        used = set(picked)
        if len(used) == n and not any(c in used and d in used for c, d in clashes):
            print(*picked)
            return
    print("NO")


main()

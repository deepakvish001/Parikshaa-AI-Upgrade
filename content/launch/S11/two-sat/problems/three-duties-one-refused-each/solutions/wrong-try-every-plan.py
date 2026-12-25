import itertools
import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    blocked = data[2]
    rules = [tuple(int(x) for x in data[3 + 3 * i:6 + 3 * i]) for i in range(m)]
    choices = [[d for d in "LSC" if d != blocked[i]] for i in range(n)]
    for plan in itertools.product(*choices):
        if all((plan[a - 1] == plan[b - 1]) == (k == 1) for a, b, k in rules):
            print("".join(plan))
            return
    print("NO")


main()

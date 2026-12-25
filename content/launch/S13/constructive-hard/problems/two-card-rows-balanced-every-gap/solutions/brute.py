import sys
from itertools import product


def main():
    k, fixed = sys.stdin.read().split()
    k = int(k)
    n = 2 ** k
    places = [0] + [2 ** i for i in range(k)]
    for first in product("RB", repeat=n):
        if any(first[at] != c for at, c in zip(places, fixed)):
            continue
        for second in product("RB", repeat=n):
            good = True
            for d in range(1, n):
                same = 0
                for row in (first, second):
                    same += sum(row[i] == row[i + d] for i in range(n - d))
                if same != n - d:
                    good = False
                    break
            if good:
                print("".join(first))
                print("".join(second))
                return


main()

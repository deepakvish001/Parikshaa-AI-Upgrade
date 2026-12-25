import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    can = data[1:]
    total = 0
    for order in itertools.permutations(range(n)):
        if all(can[p][j] == "1" for j, p in enumerate(order)):
            total += 1
    print(total % 1000000007)


import itertools
main()
